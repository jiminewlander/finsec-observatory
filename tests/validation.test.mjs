import {test} from 'node:test';import assert from 'node:assert/strict';import {evaluate,publicationGate} from '../validation/gate.mjs';import {fixtures,sources} from '../validation/fixtures.mjs';
for(const f of fixtures)test(f.name,()=>assert.equal(evaluate(f.record,sources).eligible,f.expected));
test('publication defaults to denied',()=>assert.equal(publicationGate(),false));
test('real publication blocked',()=>assert.equal(publicationGate({synthetic:false,eligible:true,approved:true}),false));
test('explicit approval required',()=>assert.equal(publicationGate({synthetic:true,eligible:true}),false));
test('synthetic publication allowed',()=>assert.equal(publicationGate({synthetic:true,eligible:true,approved:true}),true));
