import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path) => readFileSync(resolve(root, path), "utf8");
const expect = (condition, message) => {
  if (!condition) throw new Error(message);
};

const siteConfig = read("config/site.ts");
const header = read("components/layout/Header.tsx");
const footer = read("components/layout/Footer.tsx");
const layout = read("app/layout.tsx");
const legalPages = ["app/terms/page.tsx", "app/privacy/page.tsx", "app/refund/page.tsx"].map(read).join("\n");

expect(siteConfig.includes('name: "VELORA HUB"'), "site configuration must use the VELORA HUB name");
expect(siteConfig.includes('url: "https://velorahuble.com"'), "site configuration must use the production domain");
expect(siteConfig.includes('email: "support@velorahuble.com"'), "site configuration must use the support mailbox");
expect(siteConfig.includes('phone: "+1-307-220-5428"'), "site configuration must use the support phone");
expect(header.includes("VELORA HUB"), "header must display the production brand");
expect(footer.includes("+1 (307) 220-5428"), "footer must display the support phone");
expect(layout.includes("VELORA HUB"), "metadata must display the production brand");
expect(!legalPages.includes("support@brewleaf.com"), "legal pages must not expose the legacy mailbox");

console.log("Public branding configuration is ready for velorahuble.com.");
