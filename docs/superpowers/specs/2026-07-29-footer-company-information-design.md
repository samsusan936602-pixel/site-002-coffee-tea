# 页脚公司信息替换设计

## 目标

将页脚中旧的 Brew & Leaf LLC / Portland 联系信息替换为 VELORA HUB 的正式公司信息，同时保留店铺前台品牌名 “Brew & Leaf”。

## 范围

- 将 `Contact` 栏标题改为 `Company Information`。
- 展示公司名 `VELORA HUB`。
- 展示法定地址：`3550 Market St Suite 335, West Valley City, UT 84119, Salt Lake County`。
- 用 `support@velorahuble.com` 替换旧支持邮箱，并提供 `mailto:` 链接。
- 新增官网 `velorahuble.com`，提供安全的外部链接。
- 删除旧 Portland 地址、旧电话号码和 `hello@brewleaf.com`。
- 将页脚底部版权主体替换为 `VELORA HUB`，不再出现 Brew & Leaf LLC / Portland。

## 布局与可访问性

- 复用现有页脚五列网格及 MapPin、Mail 图标；官网使用现有图标库中的链接图标。
- 在移动端保持两列网格与自然换行，长地址不溢出。
- 外部域名链接使用明确的可访问文本，并在新标签页打开，附带 `rel="noreferrer"`。

## 验收与回归

- 页脚页面输出包含公司名、完整法定地址、域名和支持邮箱。
- 页脚页面输出不再包含旧 Portland 地址、旧电话、旧邮箱、Brew & Leaf LLC 或 Portland 版权文案。
- 首页在桌面端与 390px 宽度下渲染正常，无横向溢出。
- 增加一个服务端 HTML 契约检查，以防旧公司资料回归。

## 非范围

- 不更换站点前台品牌 “Brew & Leaf”。
- 不修改其他页面、支付、产品信息或公司外部系统资料。
