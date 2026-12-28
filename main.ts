// Copies POST.json from MAKEFUN_BOT_DIR (default /bot) to
// MAKEFUN_OUTPUT_DIR (default /output) after validating that its
// url is an X post URL. Node 22 stdlib only. Deterministic:
// no network, no clock, no randomness.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POST.json");
const raw = readFileSync(source, "utf8");
const parsed: unknown = JSON.parse(raw);

if (
  typeof parsed !== "object" ||
  parsed === null ||
  typeof (parsed as { url?: unknown }).url !== "string"
) {
  throw new Error("POST.json must be an object with a string url");
}

const url = (parsed as { url: string }).url;
const xPostUrl =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15}\/status|i\/web\/status)\/\d+([?#].*)?$/;

if (!xPostUrl.test(url)) {
  throw new Error(`POST.json url is not an X post URL: ${url}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POST.json"));
