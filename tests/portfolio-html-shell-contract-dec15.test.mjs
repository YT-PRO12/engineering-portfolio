import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const pages=['index.html','projects/aegised.html','projects/edupredict.html','projects/evalforge.html','projects/grid-flex.html'];

test('every recruiter-facing shell declares language, viewport and skip navigation',()=>{
  for(const path of pages){
    const html=readFileSync(resolve(ROOT,path),'utf8');
    assert.match(html,/<html lang="en">/,path);
    assert.match(html,/name="viewport"/,path);
    assert.match(html,/class="skip-link" href="#main"/,path);
    assert.match(html,/id="root"/,path);
  }
});

test('root page retains a useful no-JavaScript contact and resume fallback',()=>{
  const html=readFileSync(resolve(ROOT,'index.html'),'utf8');
  assert.match(html,/<noscript[\s\S]*?GitHub[\s\S]*?Resume PDF[\s\S]*?<\/noscript>/);
  assert.match(html,/Yatharth_Goyal_Resume\.pdf/);
});