import {test} from 'node:test';import assert from 'node:assert/strict';import {summarize} from '../docs/assurance.mjs';
test('unknown and attested are not failures or verified',()=>assert.deepEqual(summarize(['unknown','attested','unknown','unknown','unknown','unknown']),{coverage:0,assurance:null}));
test('weighted results',()=>assert.deepEqual(summarize(['verified','not_satisfied','unknown','unknown','unknown','unknown']),{coverage:45,assurance:100*25/45}));
test('all excluded',()=>assert.deepEqual(summarize(Array(6).fill('not_applicable')),{coverage:null,assurance:null}));
test('invalid input rejected',()=>assert.throws(()=>summarize(['AI claim'])));
test('repeatable',()=>{const s=Array(6).fill('verified');assert.deepEqual(summarize(s),{coverage:100,assurance:100});});
