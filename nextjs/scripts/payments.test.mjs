import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { quote, address, verifySignature, publicStatus } from '../lib/payments/rules.mjs';
import {mkdtemp} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createOrder,readOrder,claim,authorized} from '../lib/payments/server.mjs';
const catalog=[{id:'a',title:'Tea',variants:[{title:'Tin',price:19.99}]}];
test('authoritative prices, zero tax and shipping',()=>{
 assert.equal(quote([{productId:'a',variant:'Tin',qty:1,price:0}],catalog,'standard').total,2794);
 assert.equal(quote([{productId:'a',variant:'Tin',qty:3}],catalog,'standard').shipping,0);
 assert.equal(quote([{productId:'a',variant:'Tin',qty:3}],catalog,'overnight').shipping,3495);
 assert.equal(quote([{productId:'a',variant:'Tin',qty:1}],catalog,'standard').tax,0);
 assert.throws(()=>quote([],catalog,'standard'));
 assert.throws(()=>quote([{productId:'a',variant:'bad',qty:1}],catalog,'standard'));
 assert.throws(()=>quote([{productId:'a',variant:'Tin',qty:-1}],catalog,'standard'));
});
test('address validation distinguishes state and ZIP',()=>{
 const a={firstName:'Test',lastName:'Customer',address:'1 Main St',city:'Boston',state:'MA',zip:'02108',country:'US'};
 assert.equal(address(a,true).state,'MA');
 assert.throws(()=>address({...a,state:'Massachusetts'},true),/two-letter/);
 assert.throws(()=>address({...a,zip:'123'},true),/ZIP/);
 assert.throws(()=>address({...a,country:'CA'},true),/United States/);
});
test('signature uses hex key and authenticates exact bytes',()=>{
 const key='ab'.repeat(64), raw=Buffer.from('{"eventType":"test"}');
 const sig='sha512='+createHmac('sha512',Buffer.from(key,'hex')).update(raw).digest('hex');
 assert.equal(verifySignature(raw,sig,key),true);
 assert.equal(verifySignature(Buffer.from('{}'),sig,key),false);
 assert.equal(verifySignature(raw,'sha512=bad',key),false);
});
test('capture differs from settlement and review is not approval',()=>{
 assert.equal(publicStatus('capturedPendingSettlement'),'capturedPendingSettlement');
 assert.equal(publicStatus('settledSuccessfully'),'settled');
 assert.equal(publicStatus('underReview'),'review');
 assert.equal(publicStatus('unknown'),'verification_pending');
});
test('durable order credentials and single charge claim prevent duplicate submissions',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'velora-payment-test-'));process.env.PAYMENT_EVENT_LOG_PATH=join(dir,'events.ndjson');
 const {order,token}=await createOrder({total:2794});const loaded=await readOrder(order.id);
 assert.equal(authorized(loaded,token),true);assert.equal(authorized(loaded,'0'.repeat(64)),false);
 assert.equal(loaded.token,undefined);
 const attempts=await Promise.allSettled([claim(order.id),claim(order.id)]);
 assert.equal(attempts.filter(a=>a.status==='fulfilled').length,1);
});
