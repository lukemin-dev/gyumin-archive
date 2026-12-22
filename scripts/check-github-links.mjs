// 사이트와 이력서에 적은 GitHub 링크가 열리는지 GitHub REST API로 확인합니다.
// 실행: npm run check:links
// 종료 코드: 0 모두 열림, 1 깨진 링크가 있음, 2 깨진 것은 없지만 확인하지 못한 링크가 있음
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// 링크를 찾을 파일. content의 _README.md는 양식이라 사이트에 나오지 않습니다.
function sourceFiles() {
  const pages = ["src", "content"]
    .flatMap((folder) => fs.readdirSync(path.join(root, folder), { recursive: true }).map((file) => path.join(folder, file)))
    .filter((file) => /\.(tsx?|md)$/.test(file) && !path.basename(file).startsWith("_"));
  return ["README.md", "scripts/generate_resume.py", ...pages];
}

export function findLinks(text) {
  // `${이름}/경로`처럼 이어 붙인 주소는 같은 파일의 상수로 채웁니다.
  for (const [, name, value] of text.matchAll(/const (\w+) =\s*"([^"]+)"/g)) {
    text = text.replaceAll("${" + name + "}", value);
  }

  const links = text.match(/https:\/\/(github|raw\.githubusercontent)\.com\/lukemin-dev[^\s"'`<>()#?]*/g) ?? [];
  return [...new Set(links.map((link) => link.replace(/[.,/]+$/, "")))];
}

// 링크 하나를 확인할 때 불러야 하는 API 주소
export function apiPaths(link) {
  const { hostname, pathname } = new URL(link);
  const [owner, repo, ...rest] = pathname.split("/").filter(Boolean);
  if (!repo) return [`/users/${owner}`];

  const repoPath = `/repos/${owner}/${repo}`;
  if (rest[0] === "actions" && rest[1] === "workflows") {
    return [repoPath, `${repoPath}/contents/.github/workflows/${rest[2]}`];
  }

  // raw 주소에는 blob이 없고 저장소 이름 바로 뒤에 브랜치가 옵니다.
  const [kind, branch, ...file] = hostname === "github.com" ? rest : ["blob", ...rest];
  if (branch && ["blob", "tree", "raw"].includes(kind)) {
    return [repoPath, `${[repoPath, "contents", ...file].join("/")}?ref=${branch}`];
  }
  return [repoPath];
}

// 답이 200이나 404가 아니면 링크가 깨졌는지 알 수 없으므로 unknown으로 둡니다.
export async function checkLinks(links, { fetch = globalThis.fetch, token = process.env.GITHUB_TOKEN } = {}) {
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "gyumin-archive" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const answers = new Map();
  const ask = async (apiPath) => {
    try {
      const response = await fetch(`https://api.github.com${apiPath}`, { headers, signal: AbortSignal.timeout(15_000) });
      return { status: response.status, body: response.ok ? await response.json() : {} };
    } catch (error) {
      return { error: error.message };
    }
  };

  const check = async (link) => {
    for (const apiPath of apiPaths(link)) {
      if (!answers.has(apiPath)) answers.set(apiPath, await ask(apiPath));
      const { status, body, error } = answers.get(apiPath);

      if (error) return { link, result: "unknown", reason: `GitHub API에 연결하지 못했습니다: ${error}` };
      if (status === 404) {
        const reason = apiPath.includes("/contents") ? "그 브랜치에 파일이 없습니다." : "없거나 비공개입니다.";
        return { link, result: "broken", reason };
      }
      if (status !== 200) return { link, result: "unknown", reason: `GitHub API의 응답 코드가 ${status}입니다.` };
      if (body.private) return { link, result: "broken", reason: "비공개 저장소입니다." };
    }
    return { link, result: "ok" };
  };

  const results = [];
  for (const link of links) results.push(await check(link));
  return results;
}

export function exitCode(results) {
  if (results.some(({ result }) => result === "broken")) return 1;
  return results.some(({ result }) => result === "unknown") ? 2 : 0;
}

async function main() {
  const places = new Map();
  for (const file of sourceFiles()) {
    for (const link of findLinks(fs.readFileSync(path.join(root, file), "utf8"))) {
      places.set(link, [...(places.get(link) ?? []), file]);
    }
  }

  const results = await checkLinks([...places.keys()]);
  const print = (title, wanted) => {
    const found = results.filter(({ result }) => result === wanted);
    if (found.length === 0) return;
    console.log(`\n${title} ${found.length}개`);
    for (const { link, reason } of found) console.log(`- ${link}\n  ${reason} 적힌 곳: ${places.get(link).join(", ")}`);
  };

  const opened = results.filter(({ result }) => result === "ok").length;
  console.log(`GitHub 링크 ${results.length}개 중 ${opened}개가 열립니다.`);
  print("깨진 링크", "broken");
  print("확인하지 못한 링크(깨졌다는 뜻은 아닙니다)", "unknown");
  process.exitCode = exitCode(results);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
