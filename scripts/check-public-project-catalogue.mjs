/** Validate public project facts without exposing or fetching private services. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(resolve(root, "public/data.js"), "utf8");
const context = { window: {} };
vm.runInNewContext(source, context, { timeout: 1000 });
const data = context.window.PORTFOLIO_DATA;

assert.ok(data && typeof data === "object", "Portfolio data must be an object");
assert.ok(typeof data.name === "string" && data.name.trim(), "Public name is required");
assert.ok(Array.isArray(data.projects) && data.projects.length >= 4, "Public projects are required");

const ids = data.projects.map((project) => project.id);
assert.equal(new Set(ids).size, ids.length, "Project IDs must be unique");

for (const project of data.projects) {
  assert.ok(project.id && project.title && project.subtitle, "Project identity fields must be present");
  assert.match(project.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${project.id}: ID must be a lowercase URL-safe slug`);
  assert.ok(Array.isArray(project.stack) && project.stack.length > 0, `${project.id}: stack is required`);
  assert.ok(project.stack.every((item) => typeof item === "string" && item.trim()), `${project.id}: stack entries must be nonempty strings`);
  assert.equal(new Set(project.stack).size, project.stack.length, `${project.id}: stack entries must be unique`);
  if (project.repo !== undefined) {
    const url = new URL(project.repo);
    assert.equal(url.protocol, "https:", `${project.id}: repository links must use HTTPS`);
    assert.equal(url.hostname, "github.com", `${project.id}: repository must use github.com`);
    assert.ok(url.pathname.startsWith("/YT-PRO12/"), `${project.id}: repository owner must be YT-PRO12`);
  }
}

const privateProject = data.projects.find((project) => project.id === "evalforge");
assert.ok(privateProject, "EvalForge entry must remain visible as a project");
assert.equal(privateProject.repo, undefined, "Private EvalForge source must not be exposed as a public repository");
assert.equal(privateProject.sourceUrl, undefined, "Private EvalForge source URL must not be published");
console.log(`PASS: ${data.projects.length} public project entries have unique, safe metadata`);