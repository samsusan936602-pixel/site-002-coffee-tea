import assert from "node:assert/strict";
import http from "node:http";

const html = await new Promise((resolve, reject) => {
  http
    .get("http://127.0.0.1:3700/", (response) => {
      let body = "";
      response.setEncoding("utf8");
      response.on("data", (chunk) => {
        body += chunk;
      });
      response.on("end", () => resolve(body));
    })
    .on("error", reject);
});

assert.match(html, /role="group" aria-label="Accepted payment methods"/);
assert.equal(
  (html.match(/data-payment-logo=/g) || []).length,
  6,
  "renders all six accepted payment methods",
);
assert.match(html, /data-payment-layout="responsive"/);
assert.doesNotMatch(html, /<text[^>]*>AMEX<\/text>/);
assert.doesNotMatch(html, /<text[^>]*>DISC<\/text>/);

console.log("payment icon contract: passed");
