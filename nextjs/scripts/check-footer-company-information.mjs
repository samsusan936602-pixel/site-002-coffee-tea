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

for (const requiredText of [
  "Company Information",
  "VELORA HUB",
  "3550 Market St Suite 335",
  "West Valley City, UT 84119",
  "Salt Lake County",
  "support@velorahuble.com",
  "velorahuble.com",
]) {
  assert.ok(html.includes(requiredText), `Expected footer to include: ${requiredText}`);
}

for (const removedText of [
  "1625 SE Hawthorne Blvd",
  "+1-503-555-0142",
  "hello@brewleaf.com",
  "Brew &amp; Leaf LLC",
  "Portland, OR",
]) {
  assert.ok(!html.includes(removedText), `Expected footer to exclude: ${removedText}`);
}

console.log("footer company information contract: passed");
