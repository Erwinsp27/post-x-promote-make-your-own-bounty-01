import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function envDir(name: string, fallback: string): string {
  const value = process.env[name];
  return value !== undefined && value !== "" ? value : fallback;
}

const botDir = envDir("MAKEFUN_BOT_DIR", "/bot");
const outputDir = envDir("MAKEFUN_OUTPUT_DIR", "/output");

const inputPath = join(botDir, "POST.json");
const outputPath = join(outputDir, "POST.json");

try {
  const data = readFileSync(inputPath);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, data);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Error: failed to copy POST.json: ${message}`);
  process.exit(1);
}
