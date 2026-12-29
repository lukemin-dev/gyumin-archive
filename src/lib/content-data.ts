import fs from "node:fs";
import path from "node:path";
import { activities as baseActivities } from "@/data/activities";
import { notes as baseNotes } from "@/data/notes";
import { projects as baseProjects } from "@/data/projects";
import type { Activity, Note, Project } from "@/types";

type FrontmatterValue = string | string[] | boolean;
type Frontmatter = Record<string, FrontmatterValue>;

const contentRoot = path.join(process.cwd(), "content");

function markdownFiles(folder: string) {
  const directory = path.join(contentRoot, folder);

  if (!fs.existsSync(directory)) {
    return [];
  }

  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map((file) => path.join(directory, file));
}

function parseMarkdown(raw: string) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);

  if (!match) {
    return { frontmatter: {}, content: raw.trim() };
  }

  return {
    frontmatter: parseFrontmatter(match[1]),
    content: match[2].trim(),
  };
}

function parseFrontmatter(block: string): Frontmatter {
  const frontmatter: Frontmatter = {};
  let currentListKey: string | null = null;

  for (const line of block.split(/\r?\n/)) {
    if (!line.trim()) {
      continue;
    }

    const listItem = line.match(/^\s*-\s+(.*)$/);
    if (listItem && currentListKey) {
      const currentValue = frontmatter[currentListKey];
      const list = Array.isArray(currentValue) ? currentValue : [];
      frontmatter[currentListKey] = [...list, String(parseScalar(listItem[1]))];
      continue;
    }

    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!pair) {
      currentListKey = null;
      continue;
    }

    const [, key, value] = pair;
    currentListKey = null;

    if (value.trim() === "") {
      frontmatter[key] = [];
      currentListKey = key;
      continue;
    }

    frontmatter[key] = parseScalar(value);
  }

  return frontmatter;
}

function parseScalar(value: string): FrontmatterValue {
  const trimmed = value.trim();

  if (trimmed === "true") {
    return true;
  }

  if (trimmed === "false") {
    return false;
  }

  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    return trimmed
      .slice(1, -1)
      .split(",")
      .map((item) => stripQuotes(item.trim()))
      .filter(Boolean);
  }

  return stripQuotes(trimmed);
}

function stripQuotes(value: string) {
  return value.replace(/^["']|["']$/g, "");
}

function stringValue(frontmatter: Frontmatter, key: string, fallback = "") {
  const value = frontmatter[key];
  return typeof value === "string" ? value : fallback;
}

// 2026.06.11이나 2026.06처럼 적은 날짜도 2026-06-11, 2026-06으로 맞춥니다. 날짜로 읽을 수 없으면 비워 둡니다.
function dateValue(frontmatter: Frontmatter, key: string) {
  const match = stringValue(frontmatter, key).match(/^(\d{4})\D+(\d{1,2})(?:\D+(\d{1,2}))?/);
  const date = match ? match.slice(1).filter(Boolean).map((part) => part.padStart(2, "0")).join("-") : "";
  return Number.isNaN(Date.parse(date)) ? "" : date;
}

function arrayValue(frontmatter: Frontmatter, key: string, fallback: string[] = []) {
  const value = frontmatter[key];

  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value === "string" && value.trim()) {
    return value.split(",").map((item) => item.trim());
  }

  return fallback;
}

function booleanValue(frontmatter: Frontmatter, key: string, fallback = false) {
  const value = frontmatter[key];
  return typeof value === "boolean" ? value : fallback;
}

// %, #, ?는 주소에서 다른 뜻으로 쓰입니다. 그대로 두면 목록에서 눌러도 페이지가 열리지 않아 -로 바꿉니다.
function slugFromFile(filePath: string) {
  return path.basename(filePath, ".md").replace(/[%#?]/g, "-");
}

function markdownNotes(): Note[] {
  return markdownFiles("notes").map((filePath) => {
    const { frontmatter, content } = parseMarkdown(
      fs.readFileSync(filePath, "utf8"),
    );

    return {
      slug: stringValue(frontmatter, "slug", slugFromFile(filePath)),
      title: stringValue(frontmatter, "title", slugFromFile(filePath)),
      date: dateValue(frontmatter, "date"),
      summary: stringValue(
        frontmatter,
        "summary",
        content.replace(/\s+/g, " ").slice(0, 120),
      ),
      tags: arrayValue(frontmatter, "tags"),
      content,
    };
  });
}

function paragraphs(content: string) {
  return content.split(/\r?\n\s*\r?\n/).map((text) => text.trim()).filter(Boolean);
}

function markdownActivities(): Activity[] {
  return markdownFiles("activities").map((filePath) => {
    const { frontmatter, content } = parseMarkdown(
      fs.readFileSync(filePath, "utf8"),
    );

    return {
      title: stringValue(frontmatter, "title", slugFromFile(filePath)),
      period: stringValue(frontmatter, "period"),
      description: stringValue(frontmatter, "description", content),
    };
  });
}

function markdownProjects(): Project[] {
  return markdownFiles("projects").map((filePath) => {
    const { frontmatter, content } = parseMarkdown(
      fs.readFileSync(filePath, "utf8"),
    );
    const slug = stringValue(frontmatter, "slug", slugFromFile(filePath));

    return {
      slug,
      title: stringValue(frontmatter, "title", slug),
      org: stringValue(frontmatter, "org", "개인 프로젝트"),
      period: stringValue(frontmatter, "period"),
      summary: stringValue(frontmatter, "summary"),
      role: stringValue(frontmatter, "role") || undefined,
      tech: arrayValue(frontmatter, "tech"),
      background: stringValue(frontmatter, "background"),
      work: arrayValue(frontmatter, "work"),
      process: paragraphs(content),
      result: stringValue(frontmatter, "result"),
      regret: stringValue(frontmatter, "regret") || undefined,
      privateCode: booleanValue(frontmatter, "privateCode"),
      githubUrl: stringValue(frontmatter, "githubUrl") || undefined,
    };
  });
}

function byNewestDate(a: Note, b: Note) {
  return b.date.localeCompare(a.date);
}

export const notes = [...markdownNotes(), ...baseNotes].sort(byNewestDate);
export const projects = [...markdownProjects(), ...baseProjects];
export const activities = [...markdownActivities(), ...baseActivities];
