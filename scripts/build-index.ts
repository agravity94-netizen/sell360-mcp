#!/usr/bin/env tsx
/**
 * build-index.ts
 * Run: npm run index
 * Scans all MD files in /knowledge-base and builds index.json
 * The index maps every file to its path, folder, and first heading/description
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const KB_DIR = path.join(__dirname, "../knowledge-base");
const OUTPUT = path.join(__dirname, "../index.json");

interface FileEntry {
  path: string;       // relative path from knowledge-base root e.g. auth/overview.md
  folder: string;     // top-level folder e.g. auth
  title: string;      // first H1 heading from file
  description: string; // first non-heading paragraph (summary)
  size: number;       // file size in bytes
}

function extractMeta(content: string): { title: string; description: string } {
  const lines = content.split("\n").map((l) => l.trim()).filter(Boolean);

  // First H1 heading
  const titleLine = lines.find((l) => l.startsWith("# "));
  const title = titleLine ? titleLine.replace(/^#\s+/, "") : "Untitled";

  // First paragraph after headings
  const descLine = lines.find((l) => !l.startsWith("#") && l.length > 10);
  const description = descLine ? descLine.slice(0, 120) : "";

  return { title, description };
}

function walkDir(dir: string, base: string): FileEntry[] {
  const entries: FileEntry[] = [];
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      entries.push(...walkDir(fullPath, base));
    } else if (item.endsWith(".md")) {
      const relativePath = path.relative(base, fullPath).replace(/\\/g, "/");
      const folder = relativePath.split("/")[0];
      const content = fs.readFileSync(fullPath, "utf-8");
      const { title, description } = extractMeta(content);

      entries.push({
        path: relativePath,
        folder,
        title,
        description,
        size: stat.size,
      });
    }
  }

  return entries;
}

// Build index
const files = walkDir(KB_DIR, KB_DIR);

const index = {
  generated_at: new Date().toISOString(),
  total_files: files.length,
  folders: [...new Set(files.map((f) => f.folder))],
  files,
};

fs.writeFileSync(OUTPUT, JSON.stringify(index, null, 2));
console.log(`✅ Index built: ${files.length} files indexed → index.json`);
