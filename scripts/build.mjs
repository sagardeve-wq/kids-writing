import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function build() {
  if (fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true, force: true });
  }
  fs.mkdirSync(distDir, { recursive: true });

  // Copy index.html (rewrite /public/ paths cleanly for root hosting too)
  let html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  html = html.replaceAll('href="/public/', 'href="./');
  fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');

  // Copy src/ and public/ contents to dist root
  copyDir(path.join(rootDir, 'src'), path.join(distDir, 'src'));
  if (fs.existsSync(path.join(rootDir, 'public'))) {
    copyDir(path.join(rootDir, 'public'), distDir);
  }

  // Quick sanity stats
  let fileCount = 0;
  let totalBytes = 0;
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(p);
      else {
        fileCount++;
        totalBytes += fs.statSync(p).size;
      }
    }
  }
  walk(distDir);
  console.log(`Build complete: ${fileCount} files, ${(totalBytes / 1024).toFixed(1)} KB -> dist/`);
}

build();
