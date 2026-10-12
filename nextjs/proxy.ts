import {NextRequest,NextResponse} from 'next/server';
export function proxy(request:NextRequest){
 const nonce=Buffer.from(crypto.randomUUID()).toString('base64');
 const policy=`default-src 'self'; script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://js.authorize.net; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; connect-src 'self' https://api.authorize.net https://api2.authorize.net https://js.authorize.net; frame-src https://js.authorize.net https://accept.authorize.net; font-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'`;
 const h=new Headers(request.headers);h.set('x-nonce',nonce);h.set('Content-Security-Policy',policy);
 const response=NextResponse.next({request:{headers:h}});response.headers.set('Content-Security-Policy',policy);response.headers.set('Cache-Control','private, no-store');return response;
}
export const config={matcher:'/checkout/:path*'};
