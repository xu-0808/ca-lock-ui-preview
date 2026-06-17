const fs = require("fs");
const path = require("path");

const ADMIN = path.join(__dirname, "..", "admin");
const PLACEHOLDER = "___WX_LOGISTICS___";

const files = fs
  .readdirSync(ADMIN)
  .filter((f) => f.endsWith(".html"))
  .map((f) => path.join(ADMIN, f));

function applyReplacements(text) {
  let t = text.replace(/微信物流助手/g, PLACEHOLDER);

  const pairs = [
    ["认证办件审核", "认证办件"],
    ["已入库企业", "企业台账"],
    ["CA锁管理", "CA锁台账"],
    ["商品/服务管理", "商品服务配置"],
    ["订单管理", "订单办理"],
    ["物流助手", "物流发货"],
    ["退款管理", "退款处理"],
    ["订单与收款", "收款退款"],
    ["售后退款", "财务管理"],
    ["订单中心", "管理中心"],
    ["收款查询", "收款退款"],
    ["全量订单", "订单台账"],
    ["开票申请", "发票管理"],
    ["商品/服务销量", "商品销量"],
    ["企业与 CA 锁", "企业与锁"],
    ["进入数据统计", "进入经营分析"],
    ["账号设置", "账号与权限"],
    [
      "用于企业认证审核、CA锁管理、订单与发票处理。",
      "用于企业认证、订单履约、财务管理、管理中心与经营分析。",
    ],
    ["跳转退款管理", "跳转退款处理"],
    ["请前往退款管理处理", "请前往退款处理"],
    ["需在退款管理中审核", "需在退款处理中审核"],
    ["订单与收款信息", "订单信息"],
  ];

  for (const [from, to] of pairs) {
    t = t.split(from).join(to);
  }

  return t.replace(new RegExp(PLACEHOLDER, "g"), "微信物流助手");
}

for (const file of files) {
  const before = fs.readFileSync(file, "utf8");
  const after = applyReplacements(before);
  if (after !== before) {
    fs.writeFileSync(file, after);
    console.log("Labels:", path.basename(file));
  }
}
