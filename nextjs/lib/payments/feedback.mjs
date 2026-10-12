// A transport failure is not evidence that a transaction failed.
export function chargeFeedback(httpStatus, body) {
 if(httpStatus>=500||httpStatus===202) return 'verification_pending';
 const known=['declined','error','review','verification_pending','capturedPendingSettlement','settled','authorized','voided','refunded','refund_pending'];
 if(known.includes(body?.status))return body.status;
 if([400,403,409,413,429].includes(httpStatus))return 'not_submitted';
 return 'verification_pending';
}
