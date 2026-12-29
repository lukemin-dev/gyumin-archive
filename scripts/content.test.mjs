// content 폴더에 여러 모양의 Markdown을 넣고 결과를 확인합니다. 빌드 없이 돌아갑니다.
import assert from "node:assert/strict";
import fs from "node:fs";
import { registerHooks } from "node:module";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Next.js 없이 src의 TypeScript를 바로 불러옵니다.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const file = [".ts", ".tsx"].map((ext) => path.join(root, "src", specifier.slice(2) + ext)).find(fs.existsSync);
      return nextResolve(pathToFileURL(file).href, context);
    }
    return nextResolve(/^next\/[\w-]+$/.test(specifier) ? `${specifier}.js` : specifier, context);
  },
  load(url, context, nextLoad) {
    if (!/\.tsx?$/.test(url)) return nextLoad(url, context);
    const { outputText } = ts.transpileModule(fs.readFileSync(fileURLToPath(url), "utf8"), {
      compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    });
    return { format: "module", source: outputText, shortCircuit: true };
  },
});

const folder = fs.mkdtempSync(path.join(os.tmpdir(), "gyumin-archive-"));
after(() => {
  process.chdir(root);
  fs.rmSync(folder, { recursive: true });
});

function write(file, frontmatter, content = "본문") {
  fs.mkdirSync(path.dirname(path.join(folder, "content", file)), { recursive: true });
  fs.writeFileSync(path.join(folder, "content", file), `---\n${frontmatter}\n---\n\n${content}\n`);
}

write("notes/한글-파일.md", 'title: "한글 파일 이름"\ndate: "2026-06-11"');
write("projects/한글-프로젝트.md", 'title: "한글 프로젝트"\nperiod: "2026"');
write("notes/100%-C#.md", 'title: "주소에 쓸 수 없는 글자가 있는 이름"\ndate: "2026-06-11"');
write("notes/dots.md", 'title: "점으로 적은 날짜"\ndate: "2027.01.05"');
write("notes/hyphens.md", 'title: "하이픈으로 적은 날짜"\ndate: "2027-03-02"');
write("notes/korean-date.md", 'title: "한글로 적은 날짜"\ndate: "2027년 2월 3일"');
write("notes/month.md", 'title: "월까지만 적은 날짜"\ndate: "2027.04"');
write("notes/no-date.md", 'title: "날짜 없음"');
write("notes/bad-date.md", 'title: "읽을 수 없는 날짜"\ndate: "작년 여름"');
write("notes/script.md", 'title: "</script> 태그가 하는 일"\ndate: "2026-06-11"');
write("notes/steps.md", 'title: "순서"\ndate: "2026-06-11"', "1. 설치\n\n```\nnpm install\n```\n\n2. 실행\n3. 확인");

process.chdir(folder);
const { renderToStaticMarkup } = await import("react-dom/server");
const { notes } = await import("@/lib/content-data");
const { default: sitemap } = await import("@/app/sitemap");
const { GET: feed } = await import("@/app/feed.xml/route");
const notePage = await import("@/app/(ko)/notes/[slug]/page");
const projectPage = await import("@/app/(ko)/projects/[slug]/page");

// Next.js는 페이지에는 인코딩된 slug를, generateMetadata에는 이미 풀린 slug를 넘깁니다.
const params = (slug) => ({ params: Promise.resolve({ slug }) });
const render = async (page, slug) => renderToStaticMarkup(await page.default(params(encodeURIComponent(slug))));

test("파일 이름이 한글이어도 페이지가 열립니다", async () => {
  assert.match(await render(notePage, "한글-파일"), /<h1[^>]*>한글 파일 이름<\/h1>/);
  assert.match(await render(projectPage, "한글-프로젝트"), /<h1[^>]*>한글 프로젝트<\/h1>/);
  assert.equal((await notePage.generateMetadata(params("한글-파일"))).title, "한글 파일 이름 | 이규민");
  assert.equal((await projectPage.generateMetadata(params("한글-프로젝트"))).title, "한글 프로젝트 | 이규민");
});

test("파일 이름의 %, #, ?는 주소에서 -로 바꿉니다", async () => {
  assert.equal((await notePage.generateMetadata(params("100--C-"))).title, "주소에 쓸 수 없는 글자가 있는 이름 | 이규민");
});

test("사이트맵과 RSS의 주소는 인코딩합니다", async () => {
  const address = `https://gyumin-archive.vercel.app/notes/${encodeURIComponent("한글-파일")}`;

  assert.ok(sitemap().some(({ url }) => url === address));
  assert.ok((await feed().text()).includes(`<link>${address}</link>`));
});

test("날짜를 점이나 한글로 적어도 최신 글부터 보입니다", () => {
  // src/data/notes.ts의 글도 섞여 있어서 여기서 만든 글만 봅니다.
  const slugs = ["dots", "hyphens", "korean-date", "month"];
  const dates = notes.filter(({ slug }) => slugs.includes(slug)).map(({ slug, date }) => [slug, date]);

  assert.deepEqual(dates, [["month", "2027-04"], ["hyphens", "2027-03-02"], ["korean-date", "2027-02-03"], ["dots", "2027-01-05"]]);
});

test("날짜가 없거나 읽을 수 없어도 사이트맵과 RSS가 깨지지 않습니다", async () => {
  for (const { url, lastModified } of sitemap()) {
    assert.ok(!lastModified || !Number.isNaN(lastModified.getTime()), url);
  }
  assert.doesNotMatch(await feed().text(), /Invalid Date/);
});

test("제목에 </script>가 있어도 구조화 데이터가 중간에 끊기지 않습니다", async () => {
  const html = await render(notePage, "script");
  const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1];

  assert.equal(JSON.parse(json).headline, "</script> 태그가 하는 일");
});

test("번호 목록 사이에 코드가 있어도 번호가 이어집니다", async () => {
  const html = await render(notePage, "steps");

  assert.deepEqual([...html.matchAll(/<ol start="(\d+)"/g)].map((match) => match[1]), ["1", "2"]);
});
