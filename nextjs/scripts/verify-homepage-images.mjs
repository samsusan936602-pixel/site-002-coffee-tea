import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const page = readFileSync(resolve(root, "app/page.tsx"), "utf8");
const localImagePaths = [...page.matchAll(/['"](\/images\/products\/[^'"]+\.webp)['"]/g)].map((match) => match[1]);

if (page.includes("images.unsplash.com")) {
  throw new Error("Homepage must not depend on external Unsplash images.");
}

if (localImagePaths.length < 8) {
  throw new Error("Homepage must use local product images for its marketing cards.");
}

for (const imagePath of localImagePaths) {
  const diskPath = resolve(root, "public", `.${imagePath}`);
  if (!existsSync(diskPath)) {
    throw new Error(`Missing local homepage image: ${imagePath}`);
  }
}

console.log(`Verified ${localImagePaths.length} local homepage images.`);
