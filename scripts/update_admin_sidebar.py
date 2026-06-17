# -*- coding: utf-8 -*-
import re
from pathlib import Path

ADMIN = Path(__file__).resolve().parent.parent / "admin"

CERTS = {"enterprise-audit.html", "cert-case-detail.html"}
ENTERPRISE = {"enterprise-list.html", "enterprise-detail.html"}
LOCKS = {"lock-manage.html", "lock-detail.html", "lock-edit.html", "lock-add.html", "lock-renew.html"}
ORDERS = {"order-manage.html", "order-detail.html"}
LOGISTICS = {"logistics-manage.html"}
REFUNDS = {"refund-manage.html", "refund-detail.html"}
FINANCE_ORDERS = {"finance-order-manage.html", "finance-order-detail.html"}
INVOICES = {"invoice-manage.html", "invoice-detail.html"}
STATS = {
    "stats-overview.html",
    "stats-revenue.html",
    "stats-product.html",
    "stats-invoice.html",
    "stats-enterprise.html",
}
PRODUCTS = {"product-manage.html", "product-edit.html"}


def link_class(filename: str, target: str, group: set) -> str:
    if filename == target or filename in group:
        return "sidebar-link active"
    return "sidebar-link"


def active_for(filename: str, target: str, group: set) -> str:
    if filename == target or (target == "enterprise-audit.html" and filename in CERTS):
        return "sidebar-link active"
    if target == "enterprise-list.html" and filename in ENTERPRISE:
        return "sidebar-link active"
    if target == "lock-manage.html" and filename in LOCKS:
        return "sidebar-link active"
    if target == "order-manage.html" and filename in ORDERS:
        return "sidebar-link active"
    if target == "logistics-manage.html" and filename in LOGISTICS:
        return "sidebar-link active"
    if target == "refund-manage.html" and filename in REFUNDS:
        return "sidebar-link active"
    if target == "finance-order-manage.html" and filename in FINANCE_ORDERS:
        return "sidebar-link active"
    if target == "invoice-manage.html" and filename in INVOICES:
        return "sidebar-link active"
    if target == "product-manage.html" and filename in PRODUCTS:
        return "sidebar-link active"
    return "sidebar-link"


def menu_state(filename: str, group: set) -> tuple[str, str]:
    if filename in group:
        return "sidebar-menu is-open", "true"
    return "sidebar-menu", "false"


def build_nav(filename: str) -> str:
    g_cert = CERTS | ENTERPRISE | LOCKS
    g_order = ORDERS | LOGISTICS
    g_after = REFUNDS | FINANCE_ORDERS
    g_inv = INVOICES
    g_stats = STATS
    g_plat = PRODUCTS

    cert_cls, cert_exp = menu_state(filename, g_cert)
    order_cls, order_exp = menu_state(filename, g_order)
    after_cls, after_exp = menu_state(filename, g_after)
    inv_cls, inv_exp = menu_state(filename, g_inv)
    stats_cls, stats_exp = menu_state(filename, g_stats)
    plat_cls, plat_exp = menu_state(filename, g_plat)

    dash_cls = (
        "sidebar-link sidebar-link--root active"
        if filename == "dashboard.html"
        else "sidebar-link sidebar-link--root"
    )

    def a(href: str, label: str) -> str:
        cls = active_for(filename, href, set())
        return f'            <a href="{href}" class="{cls}">{label}</a>'

    stats_links = [
        ("stats-overview.html", "经营概览"),
        ("stats-revenue.html", "收入分析"),
        ("stats-product.html", "商品销量"),
        ("stats-invoice.html", "发票统计"),
        ("stats-enterprise.html", "企业与锁"),
    ]
    stats_html = "\n".join(
        f'            <a href="{h}" class="{"sidebar-link active" if filename == h else "sidebar-link"}">{l}</a>'
        for h, l in stats_links
    )

    return f"""      <nav class="sidebar-nav">
        <a href="dashboard.html" class="{dash_cls}"><svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="2.5" y="2.5" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="10" y="2.5" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="2.5" y="10" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="10" y="10" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.5"/></svg><span>工作台</span></a>
        <div class="{cert_cls}">
          <button type="button" class="sidebar-menu-toggle" aria-expanded="{cert_exp}">
            <span class="sidebar-menu-label">
              <svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3.5 15.5V5.5L9 3L14.5 5.5V15.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7 15.5V11.5H11V15.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7 7.5H7.01M11 7.5H11.01M7 10H7.01M11 10H11.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
              <span class="sidebar-menu-title">认证与企业</span>
            </span>
            <svg class="sidebar-menu-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="sidebar-submenu">
{a("enterprise-audit.html", "认证办件")}
{a("enterprise-list.html", "企业台账")}
{a("lock-manage.html", "CA锁台账")}
          </div>
        </div>
        <div class="{order_cls}">
          <button type="button" class="sidebar-menu-toggle" aria-expanded="{order_exp}">
            <span class="sidebar-menu-label">
              <svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3 6.5L9 3.5L15 6.5V12.5C15 13.05 12.5 14.5 9 14.5C5.5 14.5 3 13.05 3 12.5V6.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M3 6.5L9 9.5L15 6.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 9.5V14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              <span class="sidebar-menu-title">订单履约</span>
            </span>
            <svg class="sidebar-menu-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="sidebar-submenu">
{a("order-manage.html", "订单办理")}
{a("logistics-manage.html", "物流发货")}
          </div>
        </div>
        <div class="{after_cls}">
          <button type="button" class="sidebar-menu-toggle" aria-expanded="{after_exp}">
            <span class="sidebar-menu-label">
              <svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M5.5 3H12.5L14.5 5V15H5.5V3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7.5 8H11.5M7.5 10.5H10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M9 12.5V14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              <span class="sidebar-menu-title">售后退款</span>
            </span>
            <svg class="sidebar-menu-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="sidebar-submenu">
{a("refund-manage.html", "退款处理")}
{a("finance-order-manage.html", "收款查询")}
          </div>
        </div>
        <div class="{inv_cls}">
          <button type="button" class="sidebar-menu-toggle" aria-expanded="{inv_exp}">
            <span class="sidebar-menu-label">
              <svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M5 2.5H11.5L14.5 5.5V15.5H5V2.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M11.5 2.5V5.5H14.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7.5 8.5H11.5M7.5 11H11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              <span class="sidebar-menu-title">发票管理</span>
            </span>
            <svg class="sidebar-menu-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="sidebar-submenu">
{a("invoice-manage.html", "开票申请")}
          </div>
        </div>
        <div class="{stats_cls}">
          <button type="button" class="sidebar-menu-toggle" aria-expanded="{stats_exp}">
            <span class="sidebar-menu-label">
              <svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="3" y="10" width="2.5" height="4.5" rx="0.5" stroke="currentColor" stroke-width="1.5"/><rect x="7.75" y="6.5" width="2.5" height="8" rx="0.5" stroke="currentColor" stroke-width="1.5"/><rect x="12.5" y="3.5" width="2.5" height="11" rx="0.5" stroke="currentColor" stroke-width="1.5"/></svg>
              <span class="sidebar-menu-title">经营分析</span>
            </span>
            <svg class="sidebar-menu-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="sidebar-submenu">
{stats_html}
          </div>
        </div>
        <div class="{plat_cls}">
          <button type="button" class="sidebar-menu-toggle" aria-expanded="{plat_exp}">
            <span class="sidebar-menu-label">
              <svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="2.25" stroke="currentColor" stroke-width="1.5"/><path d="M9 2.5V4.2M9 13.8V15.5M2.5 9H4.2M13.8 9H15.5M4.55 4.55L5.75 5.75M12.25 12.25L13.45 13.45M13.45 4.55L12.25 5.75M5.75 12.25L4.55 13.45" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              <span class="sidebar-menu-title">平台设置</span>
            </span>
            <svg class="sidebar-menu-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="sidebar-submenu">
{a("product-manage.html", "商品服务配置")}
            <a href="#" class="sidebar-link" onclick="alert('系统提醒');return false">系统提醒</a>
            <a href="#" class="sidebar-link" onclick="alert('账号与权限');return false">账号与权限</a>
          </div>
        </div>
      </nav>"""


def main():
    pattern = re.compile(r"<nav class=\"sidebar-nav\">.*?</nav>", re.DOTALL)
    for path in sorted(ADMIN.glob("*.html")):
        if path.name == "login.html":
            continue
        text = path.read_text(encoding="utf-8")
        nav = build_nav(path.name)
        new_text, n = pattern.subn(nav, text, count=1)
        if n == 0:
            print(f"WARN: no nav in {path.name}")
        else:
            path.write_text(new_text, encoding="utf-8")
            print(f"Updated {path.name}")


if __name__ == "__main__":
    main()
