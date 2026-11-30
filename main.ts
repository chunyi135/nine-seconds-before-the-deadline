import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Entry program for "Nine seconds before the deadline" (make.fun).
// It copies POST.json from the repository to the output directory.
// The house reads the post itself from X; nothing else is written.
const botDir: string = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const src: string = join(botDir, "POST.json");
const raw: string = readFileSync(src, "utf8");
const data: unknown = JSON.parse(raw);
if (typeof data !== "object" || data === null || Array.isArray(data)) {
  throw new Error("POST.json must be a JSON object");
}
const url: unknown = (data as Record<string, unknown>).url;
if (typeof url !== "string") {
  throw new Error("POST.json: 'url' must be a string");
}
if (!/^https:\/\/x\.com\/[A-Za-z0-9_]{1,15}\/status\/\d+$/.test(url)) {
  throw new Error(
    `POST.json: 'url' must be an X status URL like https://x.com/<handle>/status/<id>, got: ${url}`,
  );
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POST.json"), JSON.stringify(data) + "\n", "utf8");
console.log(`copied ${src} -> ${join(outDir, "POST.json")}`);
