import test from 'node:test';
import assert from 'node:assert/strict';
import {chargeFeedback} from '../lib/payments/feedback.mjs';
test('transport and unknown responses remain uncertain',()=>{
 assert.equal(chargeFeedback(502,{error:'Bad gateway'}),'verification_pending');
 assert.equal(chargeFeedback(200,{}),'verification_pending');
 assert.equal(chargeFeedback(202,{}),'verification_pending');
});
test('only explicit outcomes are rendered',()=>{
 assert.equal(chargeFeedback(200,{status:'declined'}),'declined');
 assert.equal(chargeFeedback(200,{status:'capturedPendingSettlement'}),'capturedPendingSettlement');
 assert.equal(chargeFeedback(400,{error:'Invalid token'}),'not_submitted');
});
