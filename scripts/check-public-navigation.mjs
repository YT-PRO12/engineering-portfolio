/** Check local recruiter-facing routes and public navigation targets. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pages = [
  "index.html",
  "projects/aegised.html",
  "projects/evalforge.html",
  "projects/grid-flex.html",
  "projects/edupredict.html",
];
let checkedAssets = 0;

for (const page of pages) {
  const html = readFileSync(resolve(root, page), "utf8");
  assert.match(html, /<html lang="en">/, `${page}: missing document language`);
  assert.match(html, /class="skip-link" href="#main"/, `${page}: missing skip navigation`);
  assert.match(html, /<title>[^<]+<\/title>/, `${page}: missing document title`);
  assert.match(html, /<meta\s+name="description"\s+content="[^"]+"/, `${page}: missing search description`);
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    assert.match(match[0], /\balt="/, `${page}: every image must declare alternative text`);
  }
  const localReferences = [...html.matchAll(/(?:src|href)="(\/(?:assets|resume)\/[^"]+)"/g)];
  for (const match of localReferences) {
    const asset = resolve(root, "public", match[1].slice(1));
    assert.ok(existsSync(asset), `${page}: missing local asset ${match[1]}`);
    checkedAssets += 1;
  }
}

const readme = readFileSync(resolve(root, "README.md"), "utf8");
assert.ok(readme.includes("EvalForge"), "README must retain the EvalForge project description");
assert.ok(readme.includes("Private EvalForge code"), "Private project status must be explicit");
assert.ok(!readme.includes("https://github.com/YT-PRO12/EvalForge"), "Private EvalForge source must not be linked");
assert.ok(readme.includes("Yatharth_Goyal_Resume.pdf"), "Recruiter resume link must remain visible");
console.log(`PASS: ${pages.length} public pages and ${checkedAssets} local asset links resolve`);
