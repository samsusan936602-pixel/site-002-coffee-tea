# Source Scan Subdomain Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create `scan.velorahuble.com` as a DNS-only source-origin hostname for third-party security review.

**Architecture:** Cloudflare DNS exposes the Alibaba Cloud public IP without proxying. Nginx serves the same application for this hostname and obtains a separate public certificate. The scanner is restricted to HTTP and HTTPS and must not target the proxied production hostname or email MX records.

**Tech Stack:** Cloudflare DNS API, Alibaba Cloud ECS, Nginx, Certbot.

---

### Task 1: Create source-origin DNS record

**Files:**
- Create: Cloudflare DNS record `scan.velorahuble.com A 47.252.38.229`

- [ ] **Step 1: Check for an existing record**

Run:

```powershell
Invoke-RestMethod -Uri "https://api.cloudflare.com/client/v4/zones/<zone>/dns_records?name=scan.velorahuble.com"
```

Expected: no existing result.

- [ ] **Step 2: Create DNS-only A record**

Run:

```text
type=A, name=scan.velorahuble.com, content=47.252.38.229, proxied=false
```

Expected: Cloudflare returns `success: true` and `proxied: false`.

### Task 2: Configure source web host

**Files:**
- Create: `/etc/nginx/conf.d/velora-source-scan.conf`
- Create: `/etc/letsencrypt/live/scan.velorahuble.com/*`

- [ ] **Step 1: Add Nginx host and validate syntax**

Run:

```bash
nginx -t
systemctl reload nginx
```

Expected: Nginx accepts the source-scan virtual host.

- [ ] **Step 2: Issue certificate**

Run:

```bash
certbot --nginx -d scan.velorahuble.com
```

Expected: valid certificate and scheduled renewal.

### Task 3: Verify audit scope

**Files:**
- Verify: `https://scan.velorahuble.com`

- [ ] **Step 1: Verify direct source HTTPS response**

Run:

```bash
curl -fsSI https://scan.velorahuble.com/
```

Expected: HTTP 200 over valid TLS.

- [ ] **Step 2: Record scanner instruction**

Expected: scan only `scan.velorahuble.com` on ports 80 and 443; exclude SSH, RDP, Cloudflare proxy hostnames, and mail MX records.
