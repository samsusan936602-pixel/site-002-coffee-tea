# Footer Company Information Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the outdated footer company contact details with VELORA HUB's legal business information while leaving the customer-facing Brew & Leaf brand unchanged.

**Architecture:** Keep all legal company content local to the existing `Footer` component, since it is only rendered in the site footer. Add a small server-rendered HTML contract script that proves the required new information is present and the old legal information is gone.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS, lucide-react, Node.js assertions.

---

## File structure

- Create: `D:/site-factory/sites/site-002-coffee-tea/nextjs/scripts/check-footer-company-information.mjs` — footer HTML regression contract.
- Modify: `D:/site-factory/sites/site-002-coffee-tea/nextjs/components/layout/Footer.tsx` — replace the contact/footer copyright content only.

### Task 1: Add the failing legal-information contract

**Files:**
- Create: `D:/site-factory/sites/site-002-coffee-tea/nextjs/scripts/check-footer-company-information.mjs`

- [x] **Step 1: Write the failing test**

```js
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
```

- [x] **Step 2: Run the contract to verify it fails**

Run: `node scripts/check-footer-company-information.mjs`

Expected: an assertion failure for `Company Information`, because the current footer still renders the old `Contact` column.

### Task 2: Replace footer legal company content

**Files:**
- Modify: `D:/site-factory/sites/site-002-coffee-tea/nextjs/components/layout/Footer.tsx:4`
- Modify: `D:/site-factory/sites/site-002-coffee-tea/nextjs/components/layout/Footer.tsx:73-81`
- Modify: `D:/site-factory/sites/site-002-coffee-tea/nextjs/components/layout/Footer.tsx:87`

- [x] **Step 1: Update the existing icon import**

```tsx
import { Globe, Mail, MapPin } from "lucide-react";
```

- [x] **Step 2: Replace the contact-column JSX**

```tsx
<div>
  <h4 className="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] mb-4">Company Information</h4>
  <ul className="space-y-3">
    <li className="text-sm font-medium text-[var(--color-text-primary)]">VELORA HUB</li>
    <li className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
      <MapPin size={16} className="mt-0.5 flex-shrink-0 text-[var(--color-brand-cta)]" />
      <span>3550 Market St Suite 335<br />West Valley City, UT 84119<br />Salt Lake County</span>
    </li>
    <li className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
      <Mail size={16} className="flex-shrink-0 text-[var(--color-brand-cta)]" />
      <a href="mailto:support@velorahuble.com" className="hover:text-[var(--color-brand-cta)] transition-colors">support@velorahuble.com</a>
    </li>
    <li className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
      <Globe size={16} className="flex-shrink-0 text-[var(--color-brand-cta)]" />
      <a href="https://velorahuble.com" target="_blank" rel="noreferrer" className="hover:text-[var(--color-brand-cta)] transition-colors">velorahuble.com</a>
    </li>
  </ul>
</div>
```

- [x] **Step 3: Replace the copyright paragraph**

```tsx
<p className="text-xs text-[var(--color-text-secondary)]">© {new Date().getFullYear()} VELORA HUB. All rights reserved. West Valley City, UT.</p>
```

- [x] **Step 4: Run the contract to verify it passes**

Run: `node scripts/check-footer-company-information.mjs`

Expected: `footer company information contract: passed`.

### Task 3: Verify the focused change

**Files:**
- Verify: `D:/site-factory/sites/site-002-coffee-tea/nextjs/components/layout/Footer.tsx`
- Verify: `D:/site-factory/sites/site-002-coffee-tea/nextjs/scripts/check-footer-company-information.mjs`

- [x] **Step 1: Confirm TypeScript/Next development compilation through the home route**

Run: `curl.exe --noproxy '*' -sS -o NUL -w "%{http_code}" http://127.0.0.1:3700/`

Expected: `200`.

- [x] **Step 2: Confirm the final HTML contract once more**

Run: `node scripts/check-footer-company-information.mjs`

Expected: `footer company information contract: passed`.

- [x] **Step 3: Record version-control status**

Run: `git status --short`

Expected: this workspace has no Git metadata; record that no commit can be created rather than attempting a commit.
