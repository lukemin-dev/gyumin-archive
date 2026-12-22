import assert from "node:assert/strict";
import { test } from "node:test";
import { apiPaths, checkLinks, exitCode, findLinks } from "./check-github-links.mjs";

const repo = "https://github.com/lukemin-dev/demo";
const publicRepo = [200, { private: false }];

// 정해 둔 답만 돌려주는 가짜 fetch. 답이 없는 주소는 404입니다.
function fakeFetch(answers) {
  return async (url) => {
    const answer = answers[url.replace("https://api.github.com", "")] ?? [404];
    if (answer instanceof Error) throw answer;
    const [status, body = {}] = answer;
    return new Response(JSON.stringify(body), { status });
  };
}

async function check(link, answers) {
  const [{ result }] = await checkLinks([link], { fetch: fakeFetch(answers) });
  return result;
}

test("코드, Markdown, Python에서 링크를 한 번씩만 찾습니다", () => {
  const text = `
    githubUrl: "${repo}",
    [![CI](${repo}/actions/workflows/ci.yml/badge.svg)](${repo}/actions/workflows/ci.yml)
    '<link href="${repo}">demo</link>' 자세한 내용은 ${repo}/blob/main/docs/api.md#login.
    https://github.com/someone-else/demo https://example.com/lukemin-dev`;

  assert.deepEqual(findLinks(text), [
    repo,
    `${repo}/actions/workflows/ci.yml/badge.svg`,
    `${repo}/actions/workflows/ci.yml`,
    `${repo}/blob/main/docs/api.md`,
  ]);
});

test("상수로 이어 붙인 주소도 찾습니다", () => {
  const text = 'const assets =\n  "https://raw.githubusercontent.com/lukemin-dev/demo/main/assets";\nsrc: `${assets}/photo.jpg`';

  assert.ok(findLinks(text).includes("https://raw.githubusercontent.com/lukemin-dev/demo/main/assets/photo.jpg"));
});

test("링크 종류에 맞는 API 주소를 고릅니다", () => {
  const api = "/repos/lukemin-dev/demo";

  assert.deepEqual(apiPaths("https://github.com/lukemin-dev"), ["/users/lukemin-dev"]);
  assert.deepEqual(apiPaths(repo), [api]);
  assert.deepEqual(apiPaths(`${repo}/issues`), [api]);
  assert.deepEqual(apiPaths(`${repo}/tree/main`), [api, `${api}/contents?ref=main`]);
  assert.deepEqual(apiPaths(`${repo}/blob/main/docs/api.md`), [api, `${api}/contents/docs/api.md?ref=main`]);
  assert.deepEqual(apiPaths(`${repo}/actions/workflows/ci.yml/badge.svg`), [api, `${api}/contents/.github/workflows/ci.yml`]);
  assert.deepEqual(apiPaths("https://raw.githubusercontent.com/lukemin-dev/demo/main/assets/photo.jpg"), [
    api,
    `${api}/contents/assets/photo.jpg?ref=main`,
  ]);
});

test("공개 저장소와 그 안에 있는 파일은 통과합니다", async () => {
  const answers = {
    "/repos/lukemin-dev/demo": publicRepo,
    "/repos/lukemin-dev/demo/contents/docs/api.md?ref=main": [200, { type: "file" }],
  };

  assert.equal(await check(repo, answers), "ok");
  assert.equal(await check(`${repo}/blob/main/docs/api.md`, answers), "ok");
});

test("저장소나 파일이 없거나 비공개면 깨진 링크입니다", async () => {
  assert.equal(await check(repo, {}), "broken");
  assert.equal(await check(repo, { "/repos/lukemin-dev/demo": [200, { private: true }] }), "broken");
  assert.equal(await check(`${repo}/blob/main/docs/api.md`, { "/repos/lukemin-dev/demo": publicRepo }), "broken");
});

test("거절되거나 연결이 안 되면 깨진 링크로 보지 않습니다", async () => {
  for (const answer of [[401], [403], [429], [502], new Error("fetch failed")]) {
    assert.equal(await check(repo, { "/repos/lukemin-dev/demo": answer }), "unknown");
  }
});

test("종료 코드로 깨진 링크와 확인하지 못한 링크를 구분합니다", () => {
  const ok = { result: "ok" };
  const broken = { result: "broken" };
  const unknown = { result: "unknown" };

  assert.equal(exitCode([ok]), 0);
  assert.equal(exitCode([ok, unknown, broken]), 1);
  assert.equal(exitCode([ok, unknown]), 2);
});

test("토큰은 있을 때만 보냅니다", async () => {
  const sent = [];
  const fetch = async (url, { headers }) => {
    sent.push(headers.Authorization);
    return new Response(JSON.stringify({ private: false }));
  };

  await checkLinks([repo], { fetch, token: "abc" });
  await checkLinks([repo], { fetch, token: "" });
  assert.deepEqual(sent, ["Bearer abc", undefined]);
});
