# ASV Precheck Hardening Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reduce known source-origin exposure before a first ASV scan without claiming PCI compliance.

**Architecture:** The DNS-only scan hostname continues to serve the real VELORA application behind Nginx. System and application dependencies are patched, Nginx gains auditable hardening and legacy-path responses, and public exposure is revalidated from outside the instance. Cloud security-group changes remain separate control-plane work.

**Tech Stack:** Alibaba Cloud Linux 3, Nginx official RHEL packages, Node.js 22, Next.js, systemd, Cloudflare DNS-only scan hostname.

---

### Task 1: Preserve the rollback point

**Files:**
- Create: `/root/asv-precheck-backups/<timestamp>/nginx.tar.gz`
- Create: `/root/asv-precheck-backups/<timestamp>/velora-hub.service`
- Create: `/root/asv-precheck-backups/<timestamp>/package.json`
- Create: `/root/asv-precheck-backups/<timestamp>/package-lock.json`

- [ ] **Step 1: Capture configuration and dependency backups**

```bash
backup=/root/asv-precheck-backups/$(date +%Y%m%d-%H%M%S)
mkdir -p "$backup"
tar -C /etc -czf "$backup/nginx.tar.gz" nginx
cp /etc/systemd/system/velora-hub.service "$backup/velora-hub.service"
cp /opt/velora-hub/current/package.json "$backup/package.json"
cp /opt/velora-hub/current/package-lock.json "$backup/package-lock.json"
```

Expected: all files exist before configuration changes.

### Task 2: Patch externally exposed software

**Files:**
- Create: `/etc/yum.repos.d/nginx.repo`
- Modify: `/opt/velora-hub/current/package.json`
- Modify: `/opt/velora-hub/current/package-lock.json`

- [ ] **Step 1: Upgrade Nginx using the official supported RHEL 8 repository**

```bash
dnf -y install yum-utils
dnf -y upgrade nginx
nginx -t
systemctl restart nginx
nginx -v
```

Expected: Nginx reports a maintained official package version and remains active.

- [ ] **Step 2: Update Next.js to the patched 15.5.21 release**

```bash
cd /opt/velora-hub/current
runuser -u velora -- npm install next@15.5.21
runuser -u velora -- npm run build
systemctl restart velora-hub
```

Expected: production build completes and service restarts successfully.

### Task 3: Add reversible Nginx hardening

**Files:**
- Create: `/etc/nginx/conf.d/00-asv-hardening.conf`
- Create: `/etc/nginx/snippets/velora-legacy-paths.conf`
- Modify: `/etc/nginx/conf.d/velora-hub.conf`
- Modify: `/etc/nginx/conf.d/velora-source-scan.conf`

- [ ] **Step 1: Add response headers and hide Nginx token**

```nginx
server_tokens off;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "SAMEORIGIN" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
```

Expected: headers are returned from the source hostname.

- [ ] **Step 2: Return 410 for confirmed non-existent legacy paths**

```nginx
location = /member.php { return 410; }
location = /newreply.php { return 410; }
location = /editpost.php { return 410; }
```

Expected: exact legacy paths return 410 while product and checkout pages continue proxying normally.

- [ ] **Step 3: Validate before reload**

```bash
nginx -t
systemctl reload nginx
```

Expected: syntax verification succeeds before configuration reload.

### Task 4: Revalidate source exposure

**Files:**
- Verify: `https://scan.velorahuble.com`

- [ ] **Step 1: Confirm external HTTP, HTTPS and legacy-path responses**

```bash
curl -sI http://scan.velorahuble.com/
curl -skI https://scan.velorahuble.com/
curl -skI https://scan.velorahuble.com/member.php
```

Expected: 301, 200 and 410 respectively.

- [ ] **Step 2: Confirm services and package audit**

```bash
systemctl is-active nginx
systemctl is-active velora-hub
cd /opt/velora-hub/current && runuser -u velora -- npm audit --omit=dev
```

Expected: services are active and remaining audit findings are documented.
