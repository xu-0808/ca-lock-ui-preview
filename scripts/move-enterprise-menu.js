const fs = require("fs");
const path = require("path");

const ADMIN = path.join(__dirname, "..", "admin");
const ENTERPRISE_PAGES = new Set(["enterprise-list.html", "enterprise-detail.html"]);
const removeEnt =
  /            <a href="enterprise-list\.html" class="sidebar-link(?: active)?">企业台账<\/a>\r?\n/g;

for (const name of fs.readdirSync(ADMIN).filter((f) => f.endsWith(".html"))) {
  const file = path.join(ADMIN, name);
  let text = fs.readFileSync(file, "utf8");
  if (!text.includes("enterprise-list.html")) continue;

  text = text.replace(removeEnt, "");

  if (
    text.includes('href="order-hub-manage.html"') &&
    !/order-hub-manage\.html" class="sidebar-link[^"]*">订单台账<\/a>\r?\n            <a href="enterprise-list\.html"/.test(
      text
    )
  ) {
    const entClass = ENTERPRISE_PAGES.has(name) ? "sidebar-link active" : "sidebar-link";
    text = text.replace(
      /(            <a href="order-hub-manage\.html" class="sidebar-link(?: active)?">订单台账<\/a>\r?\n)(            <a href="lock-manage\.html")/,
      `$1            <a href="enterprise-list.html" class="${entClass}">企业台账</a>\n$2`
    );
  }

  if (ENTERPRISE_PAGES.has(name)) {
    text = text.replace(
      /(<div class="sidebar-menu) is-open(">\r?\n          <button type="button" class="sidebar-menu-toggle" aria-expanded=")true("\>\r?\n            <span class="sidebar-menu-label">\r?\n              <svg class="sidebar-menu-icon"[\s\S]*?\r?\n              <span class="sidebar-menu-title">企业与资料<\/span>)/,
      '$1$2false$3'
    );
    text = text.replace(
      /(<div class="sidebar-menu)(">\r?\n          <button type="button" class="sidebar-menu-toggle" aria-expanded=")false("\>\r?\n            <span class="sidebar-menu-label">\r?\n              <svg class="sidebar-menu-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="2.5" y="3" width="13" height="12" rx="1.5" stroke="currentColor" stroke-width="1.5"\/><path d="M6 7h6M6 10h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"\/><circle cx="13" cy="5" r="2" fill="currentColor"\/><\/svg>\r?\n              <span class="sidebar-menu-title">管理中心<\/span>)/,
      '$1 is-open$2true$3'
    );
  }

  fs.writeFileSync(file, text);
  console.log("Updated", name);
}
