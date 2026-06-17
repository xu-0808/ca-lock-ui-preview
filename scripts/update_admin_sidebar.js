const fs = require("fs");
const path = require("path");

const ADMIN = path.join(__dirname, "..", "admin");

const ORDER_AUDIT = new Set(["order-audit-manage.html", "order-audit-detail.html"]);
const ORDER_PROCESS = new Set(["order-manage.html", "order-detail.html"]);
const ORDER_MANAGEMENT = new Set([...ORDER_AUDIT, ...ORDER_PROCESS]);
const FINANCE_ORDERS = new Set([
  "finance-order-manage.html",
  "finance-order-detail.html",
  "refund-manage.html",
  "refund-detail.html",
]);
const INVOICES = new Set(["invoice-manage.html", "invoice-detail.html"]);
const FINANCE = new Set([...FINANCE_ORDERS, ...INVOICES]);
const ORDER_HUB = new Set(["order-hub-manage.html", "order-hub-detail.html"]);
const LOGISTICS_HUB = new Set(["logistics-hub-manage.html", "logistics-hub-detail.html"]);
const ENTERPRISE = new Set(["enterprise-list.html", "enterprise-detail.html"]);
const LOCKS = new Set([
  "lock-manage.html",
  "lock-detail.html",
  "lock-edit.html",
  "lock-add.html",
  "lock-renew.html",
]);
const MANAGE_CENTER = new Set([...ORDER_HUB, ...LOGISTICS_HUB, ...ENTERPRISE, ...LOCKS]);
const STATS = new Set([
  "stats-overview.html",
  "stats-revenue.html",
  "stats-product.html",
  "stats-invoice.html",
  "stats-enterprise.html",
]);
const PRODUCTS = new Set(["product-manage.html", "product-edit.html"]);
const ACCOUNTS = new Set(["account-manage.html", "account-edit.html"]);
const PLATFORM = new Set([...PRODUCTS, ...ACCOUNTS]);

function activeFor(filename, target) {
  if (filename === target) return "sidebar-link active";
  if (target === "order-audit-manage.html" && ORDER_AUDIT.has(filename)) return "sidebar-link active";
  if (target === "order-manage.html" && ORDER_PROCESS.has(filename)) return "sidebar-link active";
  if (target === "finance-order-manage.html" && FINANCE_ORDERS.has(filename)) return "sidebar-link active";
  if (target === "invoice-manage.html" && INVOICES.has(filename)) return "sidebar-link active";
  if (target === "order-hub-manage.html" && ORDER_HUB.has(filename)) return "sidebar-link active";
  if (target === "logistics-hub-manage.html" && LOGISTICS_HUB.has(filename)) return "sidebar-link active";
  if (target === "enterprise-list.html" && ENTERPRISE.has(filename)) return "sidebar-link active";
  if (target === "lock-manage.html" && LOCKS.has(filename)) return "sidebar-link active";
  if (target === "product-manage.html" && PRODUCTS.has(filename)) return "sidebar-link active";
  if (target === "account-manage.html" && ACCOUNTS.has(filename)) return "sidebar-link active";
  return "sidebar-link";
}

function menuState(filename, group) {
  return group.has(filename) ? ["sidebar-menu is-open", "true"] : ["sidebar-menu", "false"];
}

function a(filename, href, label) {
  return `            <a href="${href}" class="${activeFor(filename, href)}">${label}</a>`;
}

function buildNav(filename) {
  const [orderCls, orderExp] = menuState(filename, ORDER_MANAGEMENT);
  const [financeCls, financeExp] = menuState(filename, FINANCE);
  const [manageCls, manageExp] = menuState(filename, MANAGE_CENTER);
  const [statsCls, statsExp] = menuState(filename, STATS);
  const [platCls, platExp] = menuState(filename, PLATFORM);

  const dashCls =
    filename === "dashboard.html"
      ? "sidebar-link sidebar-link--root active"
      : "sidebar-link sidebar-link--root";

  const statsLinks = [
    ["stats-overview.html", "经营概览"],
    ["stats-revenue.html", "收入分析"],
    ["stats-product.html", "商品销量"],
    ["stats-invoice.html", "发票统计"],
    ["stats-enterprise.html", "企业与锁"],
  ];
  const statsHtml = statsLinks
    .map(
      ([h, l]) =>
        `            <a href="${h}" class="${filename === h ? "sidebar-link active" : "sidebar-link"}">${l}</a>`
    )
    .join("\n");

  return `      <nav class="sidebar-nav">
        <a href="dashboard.html" class="${dashCls}"><svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="2.5" y="2.5" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="10" y="2.5" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="2.5" y="10" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="10" y="10" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.5"/></svg><span>工作台</span></a>
        <div class="${orderCls}">
          <button type="button" class="sidebar-menu-toggle" aria-expanded="${orderExp}">
            <span class="sidebar-menu-label">
              <svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3 6.5L9 3.5L15 6.5V12.5C15 13.05 12.5 14.5 9 14.5C5.5 14.5 3 13.05 3 12.5V6.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M3 6.5L9 9.5L15 6.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 9.5V14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              <span class="sidebar-menu-title">订单管理</span>
            </span>
            <svg class="sidebar-menu-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="sidebar-submenu">
${a(filename, "order-audit-manage.html", "订单审核")}
${a(filename, "order-manage.html", "订单办理")}
          </div>
        </div>
        <div class="${financeCls}">
          <button type="button" class="sidebar-menu-toggle" aria-expanded="${financeExp}">
            <span class="sidebar-menu-label">
              <svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M5.5 3H12.5L14.5 5V15H5.5V3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7.5 8H11.5M7.5 10.5H10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M9 12.5V14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              <span class="sidebar-menu-title">财务管理</span>
            </span>
            <svg class="sidebar-menu-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="sidebar-submenu">
${a(filename, "finance-order-manage.html", "收款退款")}
${a(filename, "invoice-manage.html", "发票管理")}
          </div>
        </div>
        <div class="${manageCls}">
          <button type="button" class="sidebar-menu-toggle" aria-expanded="${manageExp}">
            <span class="sidebar-menu-label">
              <svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="2.5" y="3" width="13" height="12" rx="1.5" stroke="currentColor" stroke-width="1.5"/><path d="M6 7h6M6 10h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="13" cy="5" r="2" fill="currentColor"/></svg>
              <span class="sidebar-menu-title">管理中心</span>
            </span>
            <svg class="sidebar-menu-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="sidebar-submenu">
${a(filename, "order-hub-manage.html", "订单台账")}
${a(filename, "logistics-hub-manage.html", "物流管理")}
${a(filename, "enterprise-list.html", "企业台账")}
${a(filename, "lock-manage.html", "CA锁台账")}
          </div>
        </div>
        <div class="${statsCls}">
          <button type="button" class="sidebar-menu-toggle" aria-expanded="${statsExp}">
            <span class="sidebar-menu-label">
              <svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="3" y="10" width="2.5" height="4.5" rx="0.5" stroke="currentColor" stroke-width="1.5"/><rect x="7.75" y="6.5" width="2.5" height="8" rx="0.5" stroke="currentColor" stroke-width="1.5"/><rect x="12.5" y="3.5" width="2.5" height="11" rx="0.5" stroke="currentColor" stroke-width="1.5"/></svg>
              <span class="sidebar-menu-title">经营分析</span>
            </span>
            <svg class="sidebar-menu-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="sidebar-submenu">
${statsHtml}
          </div>
        </div>
        <div class="${platCls}">
          <button type="button" class="sidebar-menu-toggle" aria-expanded="${platExp}">
            <span class="sidebar-menu-label">
              <svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="2.25" stroke="currentColor" stroke-width="1.5"/><path d="M9 2.5V4.2M9 13.8V15.5M2.5 9H4.2M13.8 9H15.5M4.55 4.55L5.75 5.75M12.25 12.25L13.45 13.45M13.45 4.55L12.25 5.75M5.75 12.25L4.55 13.45" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              <span class="sidebar-menu-title">平台设置</span>
            </span>
            <svg class="sidebar-menu-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="sidebar-submenu">
${a(filename, "product-manage.html", "商品服务配置")}
            <a href="#" class="sidebar-link" onclick="alert('系统提醒');return false">系统提醒</a>
${a(filename, "account-manage.html", "账号与权限")}
          </div>
        </div>
      </nav>`;
}

const navRe = /<nav class="sidebar-nav">[\s\S]*?<\/nav>/;

for (const name of fs.readdirSync(ADMIN).filter((f) => f.endsWith(".html") && f !== "login.html")) {
  const file = path.join(ADMIN, name);
  let text = fs.readFileSync(file, "utf8");
  const nav = buildNav(name);
  if (!navRe.test(text)) {
    console.warn("WARN:", name);
    continue;
  }
  text = text.replace(navRe, nav);
  fs.writeFileSync(file, text);
  console.log("Updated", name);
}
