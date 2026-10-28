import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';

test('feedback event references use the full unaccented Cafe Compute name in both languages',async()=>{
  const steps=await readFile(new URL('../apps/feedback/public/feedback/steps.js',import.meta.url),'utf8');
  const admin=await readFile(new URL('../apps/feedback/admin.js',import.meta.url),'utf8');
  for(const text of ['El próximo Cafe Compute empieza contigo.','The next Cafe Compute starts with you.','¿Algo más para el próximo Cafe Compute?','Anything else for the next Cafe Compute?']){
    assert.ok(steps.includes(text),`Missing canonical event copy: ${text}`);
  }
  assert.ok(admin.includes('Lo que dejó Cafe Compute.'),'Admin heading must use the canonical event name');
  const accentedShorthand=new RegExp('\\bCaf'+String.fromCodePoint(0xe9)+'\\b','u');
  for(const source of [steps,admin])assert.doesNotMatch(source.normalize('NFC'),accentedShorthand);
});
