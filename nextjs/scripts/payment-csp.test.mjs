import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('checkout CSP permits the production Accept.js tokenization endpoint',()=>{
 const source=readFileSync(new URL('../proxy.ts',import.meta.url),'utf8');
 const directive=source.match(/connect-src ([^;]+)/)?.[1].split(/\s+/)||[];
 assert.ok(directive.includes('https://api2.authorize.net'),'Accept.js production tokenization uses api2.authorize.net');
 assert.ok(!directive.includes('*'));
});
