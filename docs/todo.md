# 待办事项



与 HTML 静态原型相关的后续工作。完成或取消时请同步更新本文件及 `change-log.md`。



---



## 待办

### v2 新需求（2026-06-11 起）

- [x] 购买流程嵌入认证资料提交（`product-apply.html`）
- [x] 订单资料驳回与修改重提（`mine-order-cert-edit.html`）
- [x] 管理端订单 + 认证一体审核（`order-detail.html`）
- [x] 经办人身份证 OCR + 人脸比对、法人身份证必传附件（`product-apply.html` 等）
- [ ] 继续按后续对话补充 v2 需求细节

### PC 管理端（见 `docs/pc-admin-design.md`）



**第一期 · 核心闭环**



- [x] 改造 `enterprise-audit.html`：列表列、页签、筛选、审核按钮

- [x] 新增 `cert-case-detail.html`（认证办件审核详情）

- [x] 新增 `enterprise-list.html`（已认证企业列表）

- [x] 改造 `enterprise-detail.html`：从列表进入、字段与小程序已认证详情对齐

- [x] 新增 `lock-detail.html`、`lock-edit.html`（CA 锁管理查看/编辑子页）

- [x] 新增 `lock-add.html`（CA 锁后台录入）

- [x] 新增 `order-detail.html`

- [ ] 新增 `invoice-detail.html`

- [x] 新增 `product-edit.html`（新疆 CA 在线办理 + 翔晟 CA 购买说明两套模板）

- [ ] 统一各管理端页面侧边栏为新菜单结构



**第二期**



- [x] 新增 `account-manage.html`、`account-edit.html`（账号与权限）

- [ ] 管理端「系统提醒」独立页面

- [ ] 平台文案 / 翔晟购买说明后台可配置（可选）



### 小程序



- [ ] 小程序企业认证页「无数据状态」独立预览页或切换演示（需求见 `design-requirements.md` 企业认证无数据状态）



## 已完成



- [x] PC 管理端设计梳理文档（`docs/pc-admin-design.md`）

- [x] 小程序翔晟 CA 锁购买说明页（`product-xs-guide.html`）

- [x] 小程序企业认证记录（`mine-cert-records.html`、`mine-cert-record-detail.html`）

- [x] 小程序收货地址管理（`mine-addresses.html`、`mine-address-form.html`）

- [x] 小程序发票管理子流程（`mine-invoices.html`、`mine-invoice-apply.html`、`mine-invoice-detail.html`）

- [x] 小程序我的订单列表页与订单详情页（`mine-orders.html`、`mine-order-detail.html`）



- [x] 多文件 HTML 静态原型（入口页 + 小程序 4 页 + 管理端 9 页）

- [x] 建立 Cursor 项目规则与文档同步维护机制

- [x] 修复 `design-requirements.md` 第 2 节代码块未闭合导致的 Markdown 结构问题

