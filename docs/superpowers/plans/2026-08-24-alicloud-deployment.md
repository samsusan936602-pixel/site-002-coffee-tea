# Aliyun Deployment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deploy the VELORA HUB Next.js site to the Alibaba Cloud ECS instance, secure it behind Nginx and HTTPS, and move the production domain after verification.

**Architecture:** Build the existing Next.js application on the single ECS instance and run it as an unprivileged systemd service on loopback port 3000. Nginx terminates TLS and proxies public traffic. Stripe and Brevo credentials remain in a root-owned environment file and the Cloudflare DNS cutover happens only after direct IP verification.

**Tech Stack:** Alibaba Cloud Linux 3, Node.js 22, npm, systemd, Nginx, Certbot, Cloudflare DNS, Stripe Checkout, Brevo API.

---

### Task 1: Verify server access and baseline

**Files:**
- Create: `/opt/velora-hub`
- Create: `/var/lib/velora-hub`

- [ ] **Step 1: Connect using the bound private key over port 8448**

Run:

```powershell
ssh -i web.pem -p 8448 root@47.252.38.229 "hostname; id; cat /etc/os-release"
```

Expected: root shell details from the Alibaba Cloud instance.

- [ ] **Step 2: Check runtime and ports**

Run:

```bash
node --version || true
npm --version || true
ss -lntp | egrep ':(80|443|3000|8448)\b' || true
```

Expected: a baseline before replacing any web configuration.

### Task 2: Transfer and build the application

**Files:**
- Transfer: `D:\site-factory\sites\site-002-coffee-tea\nextjs\*`
- Create: `/opt/velora-hub/current`

- [ ] **Step 1: Archive source without local dependencies and build artefacts**

Run:

```powershell
tar -czf $env:TEMP\velora-hub-source.tar.gz --exclude=node_modules --exclude=.next --exclude=.playwright-cli --exclude=output .
```

Expected: a source archive containing application code, public assets, lockfile and package manifest.

- [ ] **Step 2: Upload and install production build dependencies**

Run:

```bash
mkdir -p /opt/velora-hub/current
tar -xzf /tmp/velora-hub-source.tar.gz -C /opt/velora-hub/current
cd /opt/velora-hub/current
npm ci
npm run verify:stripe
npm run build
```

Expected: Stripe wiring verification and Next.js production build pass.

### Task 3: Configure runtime and reverse proxy

**Files:**
- Create: `/etc/velora-hub.env`
- Create: `/etc/systemd/system/velora-hub.service`
- Create: `/etc/nginx/conf.d/velora-hub.conf`

- [ ] **Step 1: Create root-owned runtime secrets file**

Run:

```bash
install -m 600 -o root -g root /dev/null /etc/velora-hub.env
```

Expected: credentials are never stored in the source tree or browser bundle.

- [ ] **Step 2: Start service as unprivileged user**

Run:

```bash
systemctl daemon-reload
systemctl enable --now velora-hub
curl -fsS http://127.0.0.1:3000/
```

Expected: service is active and the local HTTP response is successful.

- [ ] **Step 3: Validate Nginx configuration and proxy response**

Run:

```bash
nginx -t
systemctl reload nginx
curl -fsSI -H 'Host: velorahuble.com' http://127.0.0.1/
```

Expected: Nginx returns an HTTP response for the new application.

### Task 4: Cut over DNS, TLS and payments webhook

**Files:**
- Create: `/etc/letsencrypt/live/velorahuble.com/*`
- Create: Stripe webhook endpoint `https://velorahuble.com/api/stripe/webhook`

- [ ] **Step 1: Update Cloudflare A records after direct-IP verification**

Run:

```bash
curl -fsSI -H 'Host: velorahuble.com' http://47.252.38.229/
```

Expected: response succeeds before DNS mutation.

- [ ] **Step 2: Provision and validate certificate**

Run:

```bash
certbot --nginx -d velorahuble.com -d www.velorahuble.com
curl -fsSI https://velorahuble.com/
```

Expected: valid HTTPS response with automatic renewal configured.

- [ ] **Step 3: Register signed Stripe webhook and check checkout API**

Run:

```bash
curl -fsS -X POST https://velorahuble.com/api/checkout/session -H 'content-type: application/json' -d '{"items":[]}'
```

Expected: a controlled 400 response proves the route is live without creating an order.

### Task 5: Final verification

**Files:**
- Verify: `/opt/velora-hub/current`

- [ ] **Step 1: Verify service and logs**

Run:

```bash
systemctl is-active velora-hub
systemctl is-active nginx
journalctl -u velora-hub -n 50 --no-pager
```

Expected: both services are active with no boot failures.

- [ ] **Step 2: Verify public home, checkout empty state and checkout route**

Run:

```bash
curl -fsS https://velorahuble.com/ | grep -q 'VELORA HUB'
curl -fsS https://velorahuble.com/checkout | grep -q 'Your cart is empty'
```

Expected: public production pages render the intended content.
