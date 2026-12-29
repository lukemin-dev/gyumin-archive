// 빌드한 HTML을 확인합니다. npm run build를 먼저 돌려야 합니다.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const folder = new URL("../.next/server/app/", import.meta.url);
const pages = fs
  .readdirSync(folder, { recursive: true })
  .filter((file) => file.endsWith(".html"))
  .map((file) => ({ file, html: fs.readFileSync(new URL(file, folder), "utf8") }))
  // Next.js가 만드는 오류 화면은 뺍니다.
  .filter(({ html }) => !html.includes('<html id="__next_error__">'));

test("html의 lang이 페이지 내용의 언어와 같습니다", () => {
  const others = { "en.html": "en", "jp.html": "ja" };

  for (const { file, html } of pages) {
    assert.equal(html.match(/<html lang="([^"]*)"/)?.[1], others[file] ?? "ko", file);
  }
});

test("제목은 h1 하나로 시작하고 단계를 건너뛰지 않습니다", () => {
  for (const { file, html } of pages) {
    const levels = [...html.matchAll(/<h([1-6])[ >]/g)].map((match) => Number(match[1]));

    assert.equal(levels[0], 1, `${file}: 첫 제목이 h1이 아닙니다`);
    assert.equal(levels.filter((level) => level === 1).length, 1, `${file}: h1이 하나가 아닙니다`);
    levels.slice(1).forEach((level, index) => {
      assert.ok(level <= levels[index] + 1, `${file}: h${levels[index]} 다음에 h${level}이 나옵니다`);
    });
  }
});

test("대표 주소(canonical)와 og:url이 그 페이지의 주소입니다", () => {
  for (const { file, html } of pages.filter(({ file }) => file !== "_not-found.html")) {
    // 한글이나 C++ 같은 파일 이름은 주소에서 인코딩됩니다.
    const route = file.replace(/\.html$/, "").split(path.sep).map(encodeURIComponent).join("/");
    const address = `https://gyumin-archive.vercel.app/${route}`.replace(/\/index$/, "");

    assert.equal(html.match(/<link rel="canonical" href="([^"]*)"/)?.[1], address, file);
    assert.equal(html.match(/<meta property="og:url" content="([^"]*)"/)?.[1], address, file);
  }
});

test("다른 언어 주소는 한국어, 영어, 일본어 첫 화면에만 있고 서로를 가리킵니다", () => {
  const home = "https://gyumin-archive.vercel.app";

  for (const { file, html } of pages.filter(({ file }) => file !== "_not-found.html")) {
    const languages = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"/g)].map((match) => match.slice(1));
    const expected = ["index.html", "en.html", "jp.html"].includes(file)
      ? [["ko-KR", home], ["en-US", `${home}/en`], ["ja-JP", `${home}/jp`]]
      : [];

    assert.deepEqual(languages, expected, file);
  }
});
