// 빌드한 HTML을 확인합니다. npm run build를 먼저 돌려야 합니다.
import assert from "node:assert/strict";
import fs from "node:fs";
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
