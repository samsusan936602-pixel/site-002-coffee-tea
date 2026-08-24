import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = (path) => readFileSync(resolve(root, path), 'utf8');

const checkoutPage = read('app/checkout/page.tsx');
const sessionRoute = read('app/api/checkout/session/route.ts');
const webhookRoute = read('app/api/stripe/webhook/route.ts');
const orderNotifications = read('lib/order-notifications.ts');
const successPage = read('app/checkout/success/page.tsx');

assert.match(checkoutPage, /EmbeddedCheckoutProvider/);
assert.match(checkoutPage, /EmbeddedCheckout/);
assert.match(checkoutPage, /\/api\/checkout\/session/);
assert.match(checkoutPage, /Your cart is empty/);

assert.match(sessionRoute, /ui_mode:\s*'embedded_page'/);
assert.match(sessionRoute, /mode:\s*'payment'/);
assert.match(sessionRoute, /currency:\s*'usd'/);
assert.match(sessionRoute, /automatic_tax:\s*\{\s*enabled:\s*true\s*\}/);
assert.match(sessionRoute, /allowed_countries:\s*\[\s*'US'\s*\]/);
assert.match(sessionRoute, /getAllProducts/);
assert.match(sessionRoute, /shippingOptions/);
assert.doesNotMatch(sessionRoute, /price:\s*item\.price/);

assert.match(webhookRoute, /constructEvent/);
assert.match(webhookRoute, /checkout\.session\.completed/);
assert.match(orderNotifications, /api\.brevo\.com\/v3\/smtp\/email/);
assert.match(successPage, /stripe\.checkout\.sessions\.retrieve/);

console.log('Stripe embedded checkout wiring verified.');
