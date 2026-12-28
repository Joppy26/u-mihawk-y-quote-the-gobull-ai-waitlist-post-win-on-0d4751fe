// Copies POST.json from MAKEFUN_BOT_DIR (default /bot) to
// MAKEFUN_OUTPUT_DIR (default /output) after validating that its
// url field is a canonical X post URL. Node 22 stdlib only.
// Deterministic: no network, no clock, no randomness. The file is
// copied byte-for-byte; validation never rewrites it.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POST.json");

function fail(field: string, problem: string): never {
  throw new Error(`POST.json ${field}: ${problem}`);
}

function readPostJson(): unknown {
  let raw: string;
  try {
    raw = readFileSync(source, "utf8");
  } catch {
    fail("(file)", `cannot read ${source}`);
  }
  try {
    return JSON.parse(raw!);
  } catch {
    fail("(file)", "is not valid JSON");
  }
}

const parsed = readPostJson();

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("(root)", "must be a JSON object");
}

const urlField = (parsed as { url?: unknown }).url;
if (typeof urlField !== "string" || urlField.trim() === "") {
  fail("url", "must be a non-empty string");
}
const url = urlField as string;
if (url !== url.trim()) {
  fail("url", "must not have leading or trailing whitespace");
}

// Query strings and fragments are rejected, not silently stripped:
// scoring reads one canonical post URL, and a "?s=20"-style suffix
// would make two spellings of the same post look like different
// entries. A single trailing slash is accepted explicitly below.
if (url.includes("?") || url.includes("#")) {
  fail("url", `must not contain a query string or fragment: ${url}`);
}

function parseUrl(value: string): URL {
  try {
    return new URL(value);
  } catch {
    fail("url", `is not a valid URL: ${value}`);
  }
}

const parsedUrl = parseUrl(url);

if (parsedUrl.protocol !== "https:") {
  fail("url", `must use https, got ${parsedUrl.protocol}`);
}
const hosts = new Set([
  "x.com",
  "www.x.com",
  "mobile.x.com",
  "twitter.com",
  "www.twitter.com",
  "mobile.twitter.com",
]);
if (!hosts.has(parsedUrl.hostname)) {
  fail("url", `host must be x.com or twitter.com, got ${parsedUrl.hostname}`);
}
if (parsedUrl.username !== "" || parsedUrl.password !== "" || parsedUrl.port !== "") {
  fail("url", "must not contain credentials or a port");
}

// Path is either /<handle>/status/<id> or /i/web/status/<id>, with
// at most one trailing slash.
const path = parsedUrl.pathname.endsWith("/")
  ? parsedUrl.pathname.slice(0, -1)
  : parsedUrl.pathname;
const segments = path.split("/").slice(1);

function extractPostId(parts: string[]): string {
  if (parts.length === 3 && parts[1] === "status") {
    const handle = parts[0];
    // X handles are 1-15 characters of letters, digits and underscore.
    if (!/^[A-Za-z0-9_]{1,15}$/.test(handle)) {
      fail("url", `handle "${handle}" must be 1-15 letters, digits or underscores`);
    }
    return parts[2];
  }
  if (
    parts.length === 4 &&
    parts[0] === "i" &&
    parts[1] === "web" &&
    parts[2] === "status"
  ) {
    return parts[3];
  }
  fail("url", `path must be /<handle>/status/<id>, got ${parsedUrl.pathname}`);
}

const postId = extractPostId(segments);
if (!/^\d+$/.test(postId)) {
  fail("url", `post id "${postId}" must be digits only`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POST.json"));
