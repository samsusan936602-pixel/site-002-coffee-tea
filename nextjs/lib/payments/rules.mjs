import { createHmac, timingSafeEqual } from 'node:crypto';
export function quote(items,catalog,method='standard') {
 if(!Array.isArray(items)||!items.length||items.length>100) throw new Error('Your cart is empty or invalid.');
 if(!['standard','expedited','overnight'].includes(method)) throw new Error('Choose a shipping method.');
 const lines=items.map(i=>{
  const p=catalog.find(p=>p.id===i?.productId), v=p?.variants.find(v=>v.title===i.variant);
  if(!p||!v||!Number.isSafeInteger(i.qty)||i.qty<1||i.qty>99) throw new Error('Please check your cart items and quantities.');
  return {productId:p.id,title:p.title,variant:v.title,qty:i.qty,unit:Math.round(v.price*100)};
 });
 const subtotal=lines.reduce((a,l)=>a+l.unit*l.qty,0);
 if(subtotal>9999999) throw new Error('Please contact support for this order.');
 const shipping=method==='standard'?(subtotal>=5000?0:795):method==='expedited'?1995:3495;
 return {lines,subtotal,shipping,tax:0,total:subtotal+shipping,currency:'USD',method};
}
export function address(input,shipping=false) {
 const out={};
 for(const k of ['firstName','lastName','address','city','state','zip','country']) {
  if(typeof input?.[k]!=='string'||!input[k].trim()||input[k].length>60) throw new Error('Please complete the '+(shipping?'shipping':'billing')+' address.');
  out[k]=input[k].trim();
 }
 out.country=out.country.toUpperCase(); out.state=out.state.toUpperCase();
 if(!/^[A-Z]{2}$/.test(out.country)) throw new Error('Use a two-letter country code.');
 if(shipping&&out.country!=='US') throw new Error('Shipping is available only within the United States.');
 if(out.country==='US') {
  if(!('AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY AA AE AP').split(' ').includes(out.state)) throw new Error('Use a valid two-letter US state abbreviation.');
  if(!/^\d{5}(-\d{4})?$/.test(out.zip)) throw new Error('Enter a valid US ZIP code.');
 }
 return out;
}
export function verifySignature(raw,signature,key) {
 if(!/^[a-f0-9]{128}$/i.test(key||'')||!/^sha512=[a-f0-9]{128}$/i.test(signature||'')) return false;
 const expected=createHmac('sha512',Buffer.from(key,'hex')).update(raw).digest();
 return timingSafeEqual(expected,Buffer.from(signature.slice(7),'hex'));
}
export function publicStatus(s) {
 return ({capturedPendingSettlement:'capturedPendingSettlement',settledSuccessfully:'settled',authorizedPendingCapture:'authorized',underReview:'review',FDSPendingReview:'review',FDSAuthorizedPendingReview:'review',declined:'declined',voided:'voided',refundSettledSuccessfully:'refunded',refundPendingSettlement:'refund_pending'})[s]||'verification_pending';
}
