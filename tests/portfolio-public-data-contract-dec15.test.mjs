import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const context={window:{}};
vm.runInNewContext(readFileSync(resolve(ROOT,'public/data.js'),'utf8'),context);
const data=context.window.PORTFOLIO_DATA;

test('public catalogue has unique project IDs and usable presentation fields',()=>{
  assert.ok(Array.isArray(data.projects) && data.projects.length>=4);
  const ids=data.projects.map(project=>project.id);
  assert.equal(new Set(ids).size,ids.length);
  for(const project of data.projects){
    assert.ok(project.id && project.title && project.subtitle);
    assert.ok(Array.isArray(project.stack) && project.stack.length>0);
    assert.ok(Array.isArray(project.badges));
  }
});

test('public project source links are HTTPS and private EvalForge source is not exposed',()=>{
  const aegis=data.projects.find(project=>project.id==='aegised');
  assert.match(aegis.repo,/^https:\/\/github\.com\//);
  const evalforge=data.projects.find(project=>project.id==='evalforge');
  assert.ok(evalforge);
  assert.equal('repo' in evalforge,false);
  assert.equal('sourceUrl' in evalforge,false);
});