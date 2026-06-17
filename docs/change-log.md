# 修改日志

按时间倒序记录每次代码与文档变更。

---

## 2026-06-16

- 修改页面：`index.html`
- 修改内容：小程序端预览补全全部 miniapp 页面入口（商品办理、企业认证、订单、发票、地址等共 30 项）；原误放在管理端区块的小程序链接移至小程序区块
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-16

- 修改页面：`miniapp/product-apply.html`
- 修改内容：开启演示模式（`DEMO_MODE`），页面加载时预填企业与经办人资料、自动完成身份核验与短信验证状态；点击「立即支付」跳过表单校验直接进入支付密码弹窗；若未从商品页带入订单信息则补全默认订单摘要
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：否（仅原型演示便利）
- 是否新增设计决策：否

## 2026-06-16

- 修改页面：`admin/enterprise-list.html`；`docs/pc-admin-design.md`
- 修改内容：企业台账移除「有效经办人」统计卡片与列表列（v2 无独立企业认证，经办人无有效期概念）
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：是（企业台账字段口径）
- 是否新增设计决策：否

## 2026-06-16
- 修改内容：挂载用户提供的办理资料准备指南 UI 设计稿
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-16
- 修改内容：挂载用户提供的「我的」页 UI 设计稿
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-16
- 修改内容：挂载用户提供的商品购买页 UI 设计稿；「我的」页右侧改为设计稿待挂载占位
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-16
- 修改内容：挂载用户提供的首页 UI 设计稿；左侧 hero 区裁切设计稿顶部；商品购买页右侧改为设计稿待挂载占位
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-16

- 修改页面：`admin/stats-overview.html`、`admin/stats-revenue.html`、`admin/stats-product.html`、`admin/stats-invoice.html`、`admin/stats-enterprise.html`、`admin/dashboard.html`；`docs/pc-admin-design.md`、`docs/design-requirements.md`
- 修改内容：经营分析五页对齐当前设计——修正收入 YTD 与月度表合计不一致、已开票金额与发票管理一致（¥1,390）；企业与锁「订单待审核」跳转订单审核（3 单）；商品名与订单台账统一；更新演示日期至 2026-06-16；文档补充退款净额口径与物流管理菜单
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：是（经营分析数据口径定稿）
- 是否新增设计决策：否

## 2026-06-16

- 修改页面：`admin/order-audit-manage.html`、`docs/pc-admin-design.md`
- 修改内容：订单审核列表页签改为与订单办理一致——待处理 / 已处理 / 全部；待处理含待审核，已处理含审核通过与资料驳回；补充订单状态下拉筛选与操作提示条
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-16

- 修改页面：`admin/order-audit-manage.html`、`admin/order-manage.html`；`docs/pc-admin-design.md`、`docs/design-decisions.md`
- 修改内容：订单审核列表增加「订单金额」，与订单办理列表字段顺序对齐；统一「订单状态」口径（待审核/资料驳回/待制锁/待邮寄/待办理/已邮寄/已完成/已退款）；订单办理移除审核阶段订单，「待发货」改为「待邮寄」
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：是（订单状态术语统一）
- 是否新增设计决策：是

## 2026-06-16

- 修改页面：管理端侧栏全页、`admin/account-manage.html`、`admin/account-edit.html`；`scripts/update_admin_sidebar.js`；`docs/pc-admin-design.md`、`docs/design-decisions.md`
- 修改内容：「订单审核」与「订单办理」合并为同一一级菜单「订单管理」，下设两个二级菜单
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：否（菜单层级微调）
- 是否新增设计决策：否

## 2026-06-16

- 修改页面：`admin/dashboard.html`；`docs/pc-admin-design.md` §4.1、`docs/design-requirements.md` §12
- 修改内容：移除工作台「客户来电咨询退款」无来源演示项；近期动态改为与各模块 demo 订单/发票对齐，并补充原型与正式环境数据来源说明
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：是（工作台动态数据口径）
- 是否新增设计决策：是（近期动态不含来电类无系统来源条目）

## 2026-06-16（工作台 IA 更新）

- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：是（工作台与侧栏 IA 一致）
- 是否新增设计决策：否

## 2026-06-16（物流管理）

- 修改内容：管理中心新增「物流管理」，按微信物流助手能力设计打单列表与运单详情（addOrder/打印/path/服务通知）；原物流发货页迁移跳转
- 影响文件：上述文件、`scripts/update_admin_sidebar.js`、`docs/change-log.md`
- 是否影响长期需求：是（物流模块 IA 与微信物流助手映射）
- 是否新增设计决策：否

## 2026-06-16（订单台账对齐）

- 修改内容：订单台账全景对齐收款退款规则——退款办理跳转「财务管理 · 收款退款」；支持部分退款状态展示与退款记录；补充商户/微信支付单号；统一物流「待邮寄」用语；修正示例订单状态与数据一致性
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：是（订单台账与收款退款分工）
- 是否新增设计决策：否

## 2026-06-16（收款退款详情增强）

- 修改内容：收款退款详情页补充商品、下单人、商户订单号、微信支付订单号等信息；退款支持部分金额与多次退款（累计不超过支付金额），对接微信商户号退款 API 演示交互
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：是（退款业务规则与详情字段）
- 是否新增设计决策：否

## 2026-06-16（收款退款菜单合并）

- 修改内容：将「收款查看」与「订单退款管理」合并为单一菜单「收款退款」——同一列表既可查阅已支付订单，也可对订单办理退款；`refund-manage.html` 改为跳转至 `finance-order-manage.html`
- 影响文件：上述文件、`scripts/update_admin_sidebar.js`、`docs/change-log.md`
- 是否影响长期需求：是（财务管理菜单 IA）
- 是否新增设计决策：否

## 2026-06-16（菜单重组）

- 修改页面：管理端侧栏全页、`admin/dashboard.html`、`admin/finance-order-manage.html`、`admin/refund-manage.html`、`admin/order-audit-manage.html`、`admin/order-manage.html`、`admin/account-manage.html`、`admin/account-edit.html`；`order-materials-manage.html`、`cert-invalidate-manage.html` 等跳转页；`docs/pc-admin-design.md`、`docs/design-decisions.md`、`index.html`
- 修改内容：按实际岗位分工重组管理端菜单——移除「企业与资料」；「订单审核」「订单办理」独立一级（办理含制锁与发货，取消侧栏「物流发货」）；财务管理拆为收款查看、订单退款管理、发票管理；同步工作台、RBAC 矩阵与角色说明
- 影响文件：上述文件、`scripts/update_admin_sidebar.js`、`docs/change-log.md`
- 是否影响长期需求：是（管理端菜单 IA 按订单主流程定稿）
- 是否新增设计决策：是（订单主流程菜单分工）

## 2026-06-15

- 修改页面：`docs/pc-admin-design.md`、`index.html`
- 修改内容：同步管理中心三台账设计说明（企业台账 V2 字段、订单全景资料审核管道）；演示入口补充订单全景与企业详情示例链接
- 影响文件：上述文件、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`admin/order-hub-manage.html`、`admin/order-hub-detail.html`
- 修改内容：订单台账与订单全景演示数据对齐 v2 订单流（id 1–7）；列表移除旧订单 8/9 及西域交通、北庭示例；统计改为全部 7 / 进行中 5 / 已邮寄 1 / 已完成 2；筛选增加待审核、资料驳回、待邮寄、已退款等状态；详情页补全 auditStatus、资料审核 pipeline 首步及企业 ID 映射修正
- 影响文件：上述页面、`docs/change-log.md`
- 是否影响长期需求：否（演示数据同步）
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`admin/lock-manage.html`、`admin/lock-detail.html`
- 修改内容：CA锁台账 v2 演示数据对齐订单台账——8 条锁记录（天山/恒远/昆仑）、统计卡片与 2026-06-15 状态基准日；详情页关联订单跳转 `order-hub-detail.html?id=`（hubId 2/3 等）
- 影响文件：上述页面、`docs/change-log.md`
- 是否影响长期需求：否（演示数据同步）
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`admin/enterprise-list.html`、`admin/enterprise-detail.html`
- 修改内容：企业台账 V2 演示数据同步——丝路能源/瀚海交通首单日期与经办人状态；恒远延续单 DD20260608001 及锁号 637182；移除经办人提交记录「本人确认」列；订单详情链接改为 order-hub-detail；补充待审核/资料驳回/待办理状态样式
- 影响文件：上述页面、`docs/change-log.md`
- 是否影响长期需求：否（演示数据扩充）
- 是否新增设计决策：否

## 2026-06-15
- 修改内容：「企业台账」从「企业与资料」迁至「管理中心」（位于订单台账与 CA锁台账之间）；同步 RBAC 矩阵、设计文档与侧栏维护脚本
- 影响文件：上述页面、`docs/pc-admin-design.md`、`docs/design-decisions.md`、`scripts/update_admin_sidebar.js`、`docs/change-log.md`
- 是否影响长期需求：是（管理端菜单 IA）
- 是否新增设计决策：否（恢复管理中心三台账并列）

## 2026-06-15

- 修改页面：`admin/order-audit-manage.html`、`admin/order-audit-detail.html`、`admin/admin.css`、`admin/dashboard.html`；`miniapp/mine-orders.html`、`miniapp/mine-order-detail.html`、`miniapp/common.css`；`index.html`
- 修改内容：新增订单 DD20260610001（id=7）示例——曾被资料驳回一次，客户修改后重新提交，现处于第 2 次待审核；管理端展示审核轮次、上次驳回说明与完整轨迹
- 影响文件：上述页面、`docs/change-log.md`
- 是否影响长期需求：否（演示数据扩充）
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`admin/order-audit-manage.html`、`admin/order-audit-detail.html`、`admin/dashboard.html`、`index.html`；小程序订单状态文案
- 修改内容：订单审核列表移除「本人确认」列；「待受理审核」统一改为「待审核」；修复审核详情误读订单办理 sessionStorage 导致待审核订单显示已审核的问题
- 影响文件：上述页面、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是（订单审核模块文案与演示数据）
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`miniapp/mine-order-detail.html`、`miniapp/common.css`
- 修改内容：资料驳回订单将「驳回说明」上移至状态横幅下方，「修改订单资料」按钮紧跟驳回说明，避免用户需下翻至页底才能看到
- 影响文件：上述页面、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`miniapp/mine-order-detail.html`、`miniapp/mine-orders.html`、`miniapp/common.css`
- 修改内容：修正 DD20260609001 等示例订单的状态横幅与办理进度——资料驳回显示红色横幅；进度条支持进行中/驳回态；补全缺失的「订单与资料审核」步骤；延续待审核订单状态与列表一致
- 影响文件：上述页面、`docs/change-log.md`
- 是否影响长期需求：否（演示数据与样式修正）
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`admin/order-audit-detail.html`（新）；`order-audit-manage.html`、`dashboard.html`、`index.html`、`admin.css`
- 修改内容：新增 V2 订单审核详情页（左右分栏 + doc-viewer 六类材料预览）；列表/工作台/演示入口跳转改为 order-audit-detail；审核通过/驳回/退款写入 sessionStorage 并返回列表；补充 audit-mock-id、audit-mock-face 样式
- 影响文件：上述页面、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是（订单审核详情页定稿）
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`admin/order-audit-manage.html`（新）；管理端全部页面侧栏
- 修改内容：「订单履约」一级菜单改名为「订单管理」；其下新增二级菜单「订单审核」及列表页（布局与订单资料查阅一致，默认待受理审核页签）；订单资料查阅引导文案指向订单审核
- 影响文件：上述页面、`index.html`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是（管理端菜单结构）
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`miniapp/product-apply.html`、`miniapp/common.css`
- 修改内容：延续办理页「CA锁号/名称」字段旁增加蓝色「查询示例」链接，点击弹窗展示示例图占位（图待提供）
- 影响文件：`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`miniapp/product-detail.html`
- 修改内容：延续业务商品详情页隐藏「送至」收货地址行与快递行，购买时不再校验/选择地址；延续年数 1～5 年与单价联动更新顶部价格
- 影响文件：`docs/change-log.md`
- 是否影响长期需求：否（与既有设计一致）
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`admin/order-detail.html`、`order-materials-manage.html`、`enterprise-detail.html`、`cert-invalidate-detail.html`
- 修改内容：管理端订单资料与小程序对齐——移除 v1「认证关系/授权期限」；订单详情分「企业基本信息 / 证明材料 / 经办人信息」三块展示；补充法人身份证号、经办人身份证号、手机号验证、本人确认等字段；订单资料查阅列表「授权期限」列改为「本人确认」；企业详情经办人提交记录同步调整
- 影响文件：上述页面、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是（管理端订单资料字段定稿）
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`miniapp/product-apply.html`
- 修改内容：经办人手机号与「获取验证码」恢复为同一行始终可见；验证码输入框同步展示；身份确认完成前仅禁用获取按钮
- 影响文件：`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`miniapp/product-apply.html`、`product-apply-guide.html`、`common.css`
- 修改内容：取消独立「经办人手机验证」模块；短信验证码输入并入经办人信息板块末尾
- 影响文件：上述页面、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（经办人板块结构定稿）
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`miniapp/product-apply.html`、`mine-order-cert-edit.html`
- 修改内容：证明材料区块移至企业基本信息下方；经办人信息紧随其后；同步调整相关提示文案
- 影响文件：上述页面、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：否（页面模块顺序调整）
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`miniapp/product-apply.html`、`product-apply-guide.html`、`common.css`
- 修改内容：经办人短信验证移至资料填写完成后（法律责任勾选与支付之间）；身份确认完成前锁定；验证码 5 分钟有效期倒计时、过期重发；修改手机号或重拍身份时清除验证状态；支付前校验验证是否有效
- 影响文件：上述页面、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是（手机验证时机定稿）
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`miniapp/product-apply.html`、`product-apply-guide.html`、`common.css`
- 修改内容：经办人信息改为三步顺序相机流程（人像面→国徽面→本人拍照）；每步含取景图示、仅相机拍摄提示与相机弹层；第 3 步展示身份证人像与现场照比对示意及比对结果
- 影响文件：上述页面、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是（经办人核验交互定稿）
- 是否新增设计决策：否

## 2026-06-15

- 修改页面：`miniapp/product-apply.html`、`product-apply-guide.html`、`mine-order-cert-edit.html`、`mine-order-detail.html`、`home.html`、`product.html`、`product-detail.html`、`mine-about.html`；`admin/order-detail.html`、`admin/product-edit.html`
- 修改内容：用户侧文案去除百度/OCR/人脸比对等技术表述；改为「须经办人本人购买」「备好身份证原件」「为保障企业锁安全，核验是否为经办人本人操作」等业务语言
- 影响文件：上述页面、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（用户可见文案定稿）
- 是否新增设计决策：是（用户侧不暴露技术实现细节）

## 2026-06-15

- 修改页面：`miniapp/product-apply.html`、`product-apply-guide.html`、`mine-order-cert-edit.html`、`mine-order-detail.html`、`home.html`、`product.html`、`product-detail.html`、`mine-about.html`、`common.css`；`admin/order-detail.html`、`admin/product-edit.html`
- 修改内容：企业办理资料新增必传「法人身份证扫描件」；经办人信息改为百度身份证 OCR 识别正反面（自动填入身份信息并归档影像）+ 相机拍照 1:1 人脸比对核验；同步更新指南、订单详情、管理端附件展示及相关说明文案
- 影响文件：上述页面与 `assets/product/法人身份证扫描件示例.png`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（订单资料字段与经办人核验流程定稿）
- 是否新增设计决策：是（百度 OCR + 人脸比对、法人身份证必传）

## 2026-06-11

- 修改页面：`miniapp/product-apply-guide.html`、`product-apply.html`、`mine-order-cert-edit.html`、`common.css`
- 修改内容：办理资料准备指南改为新购/延续通用表述；材料清单增加序号，营业执照增加「示例」弹窗（`assets/product/工商营业执照盖章扫描件示例.png`）、授权书增加「下载模板」；移除清单中的联系邮箱；填写页与资料修改页邮箱改为选填
- 影响文件：上述页面、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（指南内容与资料字段定稿）
- 是否新增设计决策：是（邮箱选填、指南通用化）

## 2026-06-11

- 修改页面：`miniapp/product-apply-guide.html`（新）、`product.html`、`product-detail.html`、`product-apply.html`、`home.html`、`mine-order-cert-edit.html`、`mine-order-detail.html`、`common.css`；`index.html`
- 修改内容：新增办理资料准备指南（商品列表/详情/填写页/首页多入口）；支付前法律责任勾选确认；v2 移除订单资料授权期限采集
- 影响文件：上述页面、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（资料准备引导与合规告知定稿）
- 是否新增设计决策：是

## 2026-06-11

- 影响文件：上述页面、`docs/change-log.md`
- 是否影响长期需求：是（首页布局与 v2 账号概况定稿）
- 是否新增设计决策：否

## 2026-06-11

- 影响文件：上述页面、`docs/change-log.md`
- 是否影响长期需求：否（首页视觉对齐设计稿）
- 是否新增设计决策：否

## 2026-06-11

- 修改内容：「认证与企业」重构为「**企业与资料**」——订单资料查阅（只读检索，审核在订单办理）、企业台账（迁入本菜单，数据由订单沉淀）、企业异常处理（原认证无效）；管理中心移除企业台账；工作台/RBAC/经营分析文案同步
- 影响文件：上述文件、`docs/design-decisions.md`、`docs/version-index.md`、`docs/change-log.md`
- 是否影响长期需求：是（v2 管理端企业与资料模块 IA 定稿）
- 是否新增设计决策：是（企业与资料三分法）

## 2026-06-11

- 修改内容：修正 v2 过时文案；管理端第一步更名为「订单与资料审核」并在操作区展示订单信息+资料；购买资料表单移除认证关系、申请人改名为经办人
- 影响文件：上述页面、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（文案与表单字段定稿）
- 是否新增设计决策：是（不设认证关系，仅确认经办人）

## 2026-06-11
- 修改内容：v2 核心流程——取消独立企业认证前置，购买时提交认证资料；管理端订单一体化审核（工作人员1 审核/驳回/退款，工作人员2 制锁发货）；底部 Tab 改为三栏
- 影响文件：上述页面、`miniapp/common.css`、`docs/design-decisions.md`、`docs/version-index.md`、`docs/change-log.md`
- 是否影响长期需求：是（v2 购买与审核流程定稿第一批）
- 是否新增设计决策：是（订单绑定认证资料、双岗办理）

## 2026-06-11

- 修改页面：无（页面代码未改）
- 修改内容：建立 v1 基线目录快照——复制 `miniapp/`、`admin/`、`assets/` 及需求/决策文档至 `versions/v1-review-2026-06-10/`；新增 v1 独立入口页；根 `index.html` 标注 v2 并增加 v1 跳转；新增 `docs/version-index.md` 版本索引
- 影响文件：`versions/v1-review-2026-06-10/**`、`index.html`、`docs/version-index.md`、`docs/change-log.md`
- 是否影响长期需求：否（版本管理结构，v2 需求待后续补充）
- 是否新增设计决策：是（v1 快照只读冻结，v2 在根目录迭代）

## 2026-06-10

- 修改页面：小程序订单/发票/企业认证/商品办理/首页等（`mine-orders`、`mine-order-detail`、`mine-invoices`、`mine-invoice-detail`、`mine-invoice-apply`、`mine-refund-detail`（新）、`enterprise`、`enterprise-cert-detail`、`product-apply`、`mine-cert-records`、`mine-cert-record-detail`、`home`）、`miniapp/common.css`
- 修改内容：对齐管理端逻辑——已退款订单展示与不可开票、退款记录页、发票已红冲 Tab、订单 Tab「办理中」、认证无效/授权过期/锁禁用联动、演示数据与管理端对齐
- 影响文件：上述页面、`docs/design-requirements.md` §9.x、`docs/change-log.md`
- 是否影响长期需求：是（小程序端退款/红冲/认证无效联动定稿）
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/dashboard.html`、`admin/admin.css`
- 修改内容：工作台增加「平台待办概览」模块——6 项跨模块待办统计全岗位可见，本岗位主责项标注「与我相关」；与「待我处理」角色列表并存
- 影响文件：上述页面、`docs/pc-admin-design.md` §4.1、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/dashboard.html`、`admin/login.html`、`admin/admin.css`
- 修改内容：工作台按角色重构——系统管理员登录不进工作台；各岗位仅看自己的待办/快捷入口/动态；经营数据速览仅管理可见；优化布局（欢迎区 + 双栏 + KPI 条）
- 影响文件：上述页面、`docs/pc-admin-design.md` §4.1、`docs/design-decisions.md`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是（工作台角色化定稿）
- 是否新增设计决策：是（系统管理员 vs 业务人员登录分流）

## 2026-06-10

- 修改页面：`admin/dashboard.html`、经营分析五页（`stats-*.html`）、`admin/admin.css`
- 修改内容：对齐当前菜单 IA 重构工作台与经营分析——工作台分「运营待办」（6 项可跳转卡片）与「经营数据速览」（管理）；经营分析统一角色说明、跳转链路与台账命名
- 影响文件：上述页面、`docs/pc-admin-design.md` §4.1/§4.10、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是（工作台 vs 经营分析职责定稿）
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/account-manage.html`（新增）、`admin/account-edit.html`（新增）、全管理端侧栏
- 修改内容：实现「平台设置 → **账号与权限**」——账号列表（筛选/启停/重置密码）、新增编辑页、角色权限只读矩阵；RBAC 五角色与公司五人分工对齐
- 影响文件：上述页面、`admin/admin.css`、`scripts/update_admin_sidebar.js`、`docs/pc-admin-design.md` §4.11、`docs/design-decisions.md`、`docs/design-requirements.md`、`docs/todo.md`、`docs/change-log.md`
- 是否影响长期需求：是（账号权限模块定稿）
- 是否新增设计决策：是（RBAC 预设角色，不支持逐人勾选菜单）

## 2026-06-10

- 修改内容：二级菜单命名优化——财务管理「订单管理」→「**收款退款**」、管理中心「全量订单」→「**订单台账**」；与「发票管理」及「企业台账 / CA锁台账」形成清晰并列关系
- 影响文件：`scripts/update_admin_sidebar.js`、全管理端侧栏与页面标题/面包屑、`admin/refund-manage.html`、`index.html`、`docs/pc-admin-design.md`、`docs/design-decisions.md`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是（菜单命名定稿）
- 是否新增设计决策：是（收款退款 vs 订单台账 vs 订单办理职责区分）

## 2026-06-10

- 修改内容：菜单 IA 重命名与重组——「售后」改为「**财务管理**」（收款查询→**订单管理**、开票申请→**发票管理**）；「订单中心」改为「**管理中心**」并置于财务管理下方；**企业台账**、**CA锁台账**从认证与企业移至管理中心
- 影响文件：`scripts/update_admin_sidebar.js`、全管理端侧栏与页面标题/面包屑、`admin/refund-manage.html`、`index.html`、`docs/pc-admin-design.md`、`docs/design-decisions.md`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是（菜单 IA 定稿）
- 是否新增设计决策：是（财务管理 vs 管理中心职责分离）

## 2026-06-10

- 修改内容：新增「认证与企业 → **认证无效处理**」——针对已通过但事后发现虚假资料/投诉等情形，对已生效认证作无效处理；列表（可处理/已无效）+ 详情左右分栏（查阅/办理）
- 影响文件：上述页面、`scripts/update_admin_sidebar.js`、`index.html`、`docs/pc-admin-design.md`、`docs/design-decisions.md`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是（新增认证事后处置流程）
- 是否新增设计决策：是（认证无效 vs 审核未通过职责分离）

## 2026-06-10

- 修改内容：合并售后菜单——移除侧栏「退款处理」（`refund-manage.html` 跳转至收款查询）；「发票管理」并入一级菜单「**售后**」，二级为**收款查询**、**开票申请**；更新侧栏脚本、退款跳转链路与设计文档
- 影响文件：`scripts/update_admin_sidebar.js`、全管理端侧栏、`admin/refund-manage.html`、`admin/finance-order-manage.html`、`admin/finance-order-detail.html`、`admin/refund-detail.html`、`admin/order-hub-detail.html`、`index.html`、`docs/pc-admin-design.md`、`docs/design-decisions.md`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是（售后菜单 IA 定稿）
- 是否新增设计决策：是（退款与收款统一入口；开票归入售后）

## 2026-06-10

- 修改页面：`admin/order-hub-detail.html`、`admin/admin.css`
- 修改内容：订单全景「订单信息」查阅区补全字段，与订单办理详情对齐——含规格/配送/数量或延续信息、支付与时间节点、企业与人员、收货地址等
- 影响文件：上述页面、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/order-hub-detail.html`、`admin/admin.css`
- 修改内容：订单全景详情改为四模块（订单/制锁/物流/开票），每模块左右分栏——左侧查阅、右侧办理；退款并入订单信息模块
- 影响文件：上述页面、`docs/pc-admin-design.md` §4.7、`docs/change-log.md`
- 是否影响长期需求：否（详情页布局调整）
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/order-hub-manage.html`（新增）、`admin/order-hub-detail.html`（新增）、`admin/admin.css`、全管理端侧栏
- 修改内容：新增一级菜单「**订单中心**」、二级「**全量订单**」；列表展示订单/制锁/物流/开票/退款五维状态；详情页「订单全景」支持查阅全链路信息并办理退款、锁禁用、物流拦截/标注、发票红冲
- 影响文件：上述页面、`scripts/update_admin_sidebar.js`、`index.html`、`docs/pc-admin-design.md` §3.2/§3.4/§4.7、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（新增跨模块订单全景模块）
- 是否新增设计决策：是（订单中心 vs 订单履约职责分离）

## 2026-06-10

- 修改页面：`admin/refund-manage.html`、`admin/refund-detail.html`、`admin/finance-order-manage.html`、`admin/finance-order-detail.html`、`miniapp/mine-order-detail.html`
- 修改内容：定制商品不支持小程序退款申请；退款改由事务员在「收款查询」针对订单填写原因并**确认退款**（原路退回）；「退款处理」改为记录查阅，移除用户申请/审核驳回流程
- 影响文件：上述页面、`docs/design-decisions.md`、`docs/design-requirements.md`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是（明确退款业务规则）
- 是否新增设计决策：是（小程序不可申请退款；管理端工作人员直接退款）

## 2026-06-10
- 修改内容：认证办件、订单办理列表筛选区将「时间起」「时间止」合并为一项日期区间（标签 + 起至止），减少换行
- 影响文件：上述页面、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/enterprise-audit.html`、`admin/order-manage.html`
- 修改内容：认证办件列表增加「办件状态」下拉筛选（待审核/已通过/审核未通过）；订单办理列表增加「订单状态」下拉筛选（待制锁/待发货/待办理/已邮寄/已完成），与页签及其他条件联动
- 影响文件：上述页面、`docs/change-log.md`
- 是否影响长期需求：否（列表筛选能力增强）
- 是否新增设计决策：否

## 2026-06-10
- 修改内容：按推荐方案重组菜单 IA——一级菜单改为**认证与企业、订单履约、售后退款、发票管理、经营分析、平台设置**；二级菜单动词化命名（认证办件、企业台账、订单办理、退款处理、收款查询、开票申请等）；新增脚本 `scripts/update_admin_sidebar.js` 统一维护侧栏
- 影响文件：上述页面、`docs/pc-admin-design.md` §3.2/§3.4/§4.9/§4.10、`docs/design-decisions.md`、`docs/design-requirements.md` §18、`docs/change-log.md`
- 是否影响长期需求：是（管理端菜单 IA 正式定稿）
- 是否新增设计决策：是（菜单按岗位业务域分类与命名规范）

## 2026-06-10
- 修改内容：按公司实际五人分工调整角色与菜单——**系统管理员**（商品/系统）、**事务员1**（认证审核/退费/订单收款查阅）、**事务员2**（订单制锁/物流）、**财务**（仅发票管理）、**管理**（数据统计）；退款管理从财务移至企业与认证；财务子菜单仅保留发票管理；相关页面顶栏与角色说明条同步
- 影响文件：上述页面、`docs/pc-admin-design.md` §3.2/§3.4/§4.9/§4.10、`docs/design-decisions.md`、`docs/design-requirements.md` §18.2–18.4、`docs/change-log.md`
- 是否影响长期需求：是（正式确定五人角色与菜单权限）
- 是否新增设计决策：是（角色分工与跨角色协作规则）

## 2026-06-10

- 修改页面：`admin/finance-order-manage.html`（新增）、`admin/finance-order-detail.html`（新增）、`admin/refund-manage.html`（新增）、`admin/refund-detail.html`（新增）；全管理端侧栏「财务」子菜单扩展
- 修改内容：~~财务一级菜单增加「订单与收款」「退款管理」~~（已于同日后续条目按五人分工调整：退款移至企业与认证/事务员1，财务仅保留发票管理）
- 影响文件：上述页面及 `admin/*.html` 侧栏、`index.html`、`docs/pc-admin-design.md`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（明确财务角色菜单与退款流程）
- 是否新增设计决策：是（财务 vs 业务订单职责分离）

## 2026-06-10

- 修改页面：`admin/stats-overview.html`（新增）、`admin/stats-revenue.html`（新增）、`admin/stats-product.html`（新增）、`admin/stats-invoice.html`（新增）、`admin/stats-enterprise.html`（新增）、`admin/dashboard.html`、`admin/admin.css`、`index.html`
- 修改内容：新增「数据统计」侧栏模块（经营概览、收入分析、商品/服务销量、发票统计、企业与 CA 锁），面向企业管理人员；工作台增加经营数据速览入口；补充统计页样式与演示数据
- 影响文件：上述页面、`docs/pc-admin-design.md` §4.10、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（新增统计分析模块 IA 与口径）
- 是否新增设计决策：是（工作台 vs 数据统计职责分离）

## 2026-06-10

- 修改页面：`admin/stats-revenue.html`、`admin/stats-product.html`、`admin/stats-invoice.html`、`admin/stats-enterprise.html`
- 修改内容：新增数据统计子模块 4 个明细页——收入分析（YTD KPI、业务类型筛选、月度表）、商品/服务销量（本期/累计双列、订单笔数柱状图）、发票统计（状态 KPI、类型与月度表、链至发票管理）、企业与 CA 锁（企业/锁 KPI、月度增长与来源分布）；侧栏与经营概览一致
- 影响文件：`admin/stats-revenue.html`、`admin/stats-product.html`、`admin/stats-invoice.html`、`admin/stats-enterprise.html`、`docs/change-log.md`
- 是否影响长期需求：是（补全数据统计子页面）
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/invoice-detail.html`、`admin/invoice-manage.html`、`admin/admin.css`
- 修改内容：已开票发票详情增加开票后操作：查看/下载电子发票、发送发票邮件（含发送记录）、发票红冲（填原因后作废）；红冲后状态为已红冲，列表同步展示
- 影响文件：`admin/invoice-detail.html`、`admin/invoice-manage.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是（明确已开票后续操作能力）
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/invoice-detail.html`
- 修改内容：发票详情关联订单表格增加「完成时间」「开票状态」列；完成时间与订单详情演示数据对齐，开票状态随当前申请状态展示
- 影响文件：`admin/invoice-detail.html`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/invoice-manage.html`
- 修改内容：发票管理列表页签与统计卡片「待开票」改为「待处理」，与订单管理、认证审核列表命名一致；列表行状态仍区分待审核/待开票
- 影响文件：`admin/invoice-manage.html`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/invoice-manage.html`、`admin/invoice-detail.html`
- 修改内容：发票管理列表新增 4 条待处理演示数据（多订单合并 2/3 笔、抬头与订单企业不一致、专票待审核）；详情关联订单增加订单企业列及抬头不一致提示；修正列表 sessionStorage 状态同步列索引
- 影响文件：`admin/invoice-manage.html`、`admin/invoice-detail.html`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/invoice-detail.html`
- 修改内容：发票详情页两大模块顺序调整为：申请概览 → 查阅区 → 办理区
- 影响文件：`admin/invoice-detail.html`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/invoice-detail.html`、`admin/invoice-manage.html`
- 修改内容：发票详情改为先财务审核（通过/驳回）再开票的两步流程；开具发票改为一键开票/线下上传 Tab 二选一；列表待处理状态改为待审核
- 影响文件：`admin/invoice-detail.html`、`admin/invoice-manage.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是（明确财务审核与开票方式选择规则）
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/invoice-detail.html`
- 修改内容：修复开票处理区 HTML 字符串引号不匹配导致脚本无法执行、页面空白的问题
- 影响文件：`admin/invoice-detail.html`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/invoice-detail.html`
- 修改内容：开票处理支持双路径：第三方平台一键开票（类快递派单）与线下开票后上传 PDF/OFD；已开票记录展示开票方式、发票号码或文件
- 影响文件：`admin/invoice-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是（明确开票双路径业务规则）
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/invoice-detail.html`（新增）
- 修改内容：发票详情页：申请概览模块 + 工作人员操作区（待开票处理/已开票记录/驳回记录）+ 查阅区（发票信息、专票字段、关联订单只读、申请账号、驳回说明）；演示数据 id 1～7 与列表对齐，支持 sessionStorage 持久化开票与驳回
- 影响文件：`admin/invoice-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/invoice-manage.html`
- 修改内容：发票管理列表对齐订单/审核模式：页签待开票/已处理/全部、统计卡片、筛选联动、待开票按申请时间升序、操作统一为去处理/查看；补充 7 条演示数据
- 影响文件：`admin/invoice-manage.html`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/order-detail.html`
- 修改内容：制锁步骤中企业名称与统一社会信用代码改为整行展示，信用代码标签加宽避免换行；查阅区收货地址拆分为收件人、收件手机号、详细地址分段展示
- 影响文件：`admin/order-detail.html`、`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/order-detail.html`（样式）
- 修改内容：工作人员操作区内办理流程与办理操作步骤统一三色：已完成绿色、当前步骤黄色、待进行灰色
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/order-detail.html`（样式）
- 修改内容：办理流程进度条区域压缩高度：减小内边距、节点间距与圆点尺寸（横向仍占满整行）
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/order-detail.html`
- 修改内容：订单详情顶部重构为「订单概览」模块：渐变背景区头展示订单编号，浅灰统计带承载三卡片，底部状态条按订单状态着色，与下方两大关注区形成清晰模块层级
- 影响文件：`admin/order-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/order-detail.html`
- 修改内容：订单详情页划分为「工作人员操作区」（办理流程 + 办理操作）与「订单相关信息」（订单信息、办理人、收货地址、物流、关联锁）两大区块，通过边框色彩与区头标题突出不同关注区
- 影响文件：`admin/order-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-10

- 修改页面：`admin/order-manage.html`、`admin/order-detail.html`
- 修改内容：订单管理列表新增已完成快递派单的示例订单 DD20260601003（已邮寄、待揽收）；统计卡片全部订单 10 条、已邮寄 2 条
- 影响文件：`admin/order-manage.html`、`admin/order-detail.html`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/order-manage.html`、`admin/order-detail.html`
- 修改内容：订单管理新增 4 条示例（待制锁/待发货/延续待办等）；待处理按支付时间升序；详情页制锁完成后 sessionStorage 持久化并进入快递下单步骤，支持一键派单→保存运单号完整演示
- 影响文件：`admin/order-manage.html`、`admin/order-detail.html`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/order-detail.html`
- 修改内容：订单详情改为工作人员办理页：新办流程（支付→制锁→快递→完成）、延续流程（支付→延锁→完成）；办理操作区含复制制锁信息、录入锁名称、一键派单/录入运单号、确认延锁；移除页头打单/标记完成按钮
- 影响文件：`admin/order-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是（明确订单办理工作流）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/order-manage.html`
- 修改内容：操作列表头与列居中对齐；操作统一为「去处理」，移除「前往打单」「补打面单」
- 影响文件：`admin/order-manage.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/order-manage.html`
- 修改内容：订单列表增加待处理/已处理/全部页签（对齐认证办件审核）；默认待处理；筛选与页签联动；空状态提示
- 影响文件：`admin/order-manage.html`、`docs/pc-admin-design.md`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/order-detail.html`（新增）、`admin/order-manage.html`
- 修改内容：订单管理后续详情页：状态横幅、办理进度、物流/订单/申请人/地址/关联锁模块；新购与延续分支；列表增加业务类型与待办理状态，操作链至详情
- 影响文件：`admin/order-detail.html`、`admin/order-manage.html`、`admin/enterprise-detail.html`、`admin/lock-detail.html`、`admin/logistics-manage.html`、`admin/admin.css`、`index.html`、`docs/pc-admin-design.md`、`docs/design-requirements.md`、`docs/todo.md`、`docs/change-log.md`
- 是否影响长期需求：是（补全订单详情页需求）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/product-edit.html`（新增）、`admin/product-manage.html`
- 修改内容：商品/服务管理后续配置页：在线办理（新购/延续）与购买说明三套模板；列表编辑/新增跳转；字段与小程序详情页、翔晟说明页一一对照
- 影响文件：`admin/product-edit.html`、`admin/product-manage.html`、`index.html`、`docs/pc-admin-design.md`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/todo.md`、`docs/change-log.md`
- 是否影响长期需求：是（补全商品/服务管理配置页需求）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端各列表页
- 修改内容：统一列表操作列为文字链接样式（`table-actions` + `btn-link`），去除企业列表/认证审核中的描边实心按钮差异
- 影响文件：`admin/enterprise-list.html`、`admin/enterprise-audit.html`、`admin/enterprise-detail.html`、`admin/lock-detail.html`、`admin/cert-case-detail.html`、`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：是（列表操作列统一使用文字链接，不用 btn-sm 实心/描边按钮）

## 2026-06-08

- 修改页面：`admin/enterprise-detail.html`
- 修改内容：企业 CA 锁区去除「录入/维护锁信息」；列表「申请人」改为「初始来源」；操作列居中且仅保留「查看」跳转锁详情
- 影响文件：`admin/enterprise-detail.html`、`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-detail.html`
- 修改内容：所属企业「查看」与有效期「延续」统一为同款蓝色文字链接样式
- 影响文件：`admin/lock-detail.html`、`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-detail.html`
- 修改内容：顶部移除「查看企业」「延续」按钮；所属企业卡片增加蓝色「查看」链接，有效期卡片增加「延续」小按钮
- 影响文件：`admin/lock-detail.html`、`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-detail.html`
- 修改内容：修复启停开关切换后无效果问题；去掉 reload，切换后立即刷新状态、办理轨迹与开关文案
- 影响文件：`admin/lock-detail.html`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-detail.html`
- 修改内容：详情页启用/停用由两个按钮改为开关交互（已启用/已停用 + 切换确认）
- 影响文件：`admin/lock-detail.html`、`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-manage.html`、`admin/lock-detail.html`、`index.html`
- 修改内容：CA 锁列表与详情操作「编辑」改为「延续」，跳转 `lock-renew.html?lockId=`
- 影响文件：上述 HTML、`docs/design-requirements.md`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是（操作入口调整）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-renew.html`
- 修改内容：延续 CA 页 UI 对齐新增页；三步流程——搜索选择库内锁、展示 CA锁信息、填写延续后有效期止
- 影响文件：`admin/lock-renew.html`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-add.html`
- 修改内容：仅收紧页内间距与控件高度（卡片间距、内边距、表单项行高），使新增表单尽量一屏展示，样式不变
- 影响文件：`admin/lock-add.html`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-add.html`
- 修改内容：参考政务卡片样式重做满宽模块（蓝条标题、白底阴影卡片、浅灰内容区）；CA锁号/名称与有效期合并为「CA锁信息」第三步
- 影响文件：`admin/lock-add.html`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-add.html`
- 修改内容：去掉整体外框，各步骤改为独立小卡片；企业名称说明紧贴输入框；有效期、初始来源、备注拆回三步（4/5/6）
- 影响文件：`admin/lock-add.html`、`admin/admin.css`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-add.html`
- 修改内容：新增页改为紧凑一屏布局，各步骤同时展示；锁类型不再切换字段，统一 CA锁号/名称录入并附说明；合并有效期/初始来源/备注为一步
- 影响文件：`admin/lock-add.html`、`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-add.html`
- 修改内容：新增 CA 锁页改为六步分板块表单——CA 类型双大按钮、企业库模糊搜索/手填、手工录入第三方制锁结果、有效期默认当天、初始来源默认「人工录入」、内部备注；移除平台自动生成锁号逻辑与申请人字段
- 影响文件：`admin/lock-add.html`、`admin/admin.css`、`docs/design-requirements.md`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是（新增入库交互与制锁来源说明）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：CA 锁相关页（`lock-manage` / `lock-add` / `lock-renew` / `lock-detail` / `lock-edit`）
- 修改内容：「来源」统一更正为「初始来源」——仅首次入库时记录；订单延续或人工延续仅在办理轨迹中记录，不更改初始来源标识；延续登记页移除来源字段
- 影响文件：上述 HTML、`docs/design-requirements.md`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是（字段语义澄清）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-manage.html`、`admin/lock-renew.html`（新增）
- 修改内容：「CA 锁台账」模块改名为「CA入库」；说明改为订单自动生成等特殊情况外可独立新增/延续登记；新增「延续 CA」按钮及延续登记页
- 影响文件：`admin/lock-manage.html`、`admin/lock-renew.html`、`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-manage.html`
- 修改内容：操作列表头改为居中对齐
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：`admin/lock-manage.html`
- 修改内容：表格新增「企业名称」列（主行企业名、副行统一社会信用代码），CA锁号/名称列仅保留锁号；操作列表头改为左对齐
- 影响文件：`admin/lock-manage.html`、`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端左侧一级菜单（全部业务页）
- 修改内容：为一级菜单增加图标：工作台（宫格）、企业与认证（建筑）、商品与订单（包裹）、财务（单据）、系统（设置）
- 影响文件：`admin/admin.css`、各 `admin/*.html`（除 login）、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端左侧菜单
- 修改内容：菜单项高度调整为 55px（`--sidebar-item-height`）
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端左侧菜单样式
- 修改内容：一级与二级菜单统一 14px 字号、统一行高 40px（`--sidebar-item-height`）；选中态改为与侧栏同宽的无圆角长方形高亮
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端左侧菜单（全部业务页）
- 修改内容：菜单由小标题分组改为一级下拉 + 二级子菜单结构；「企业与认证」「商品与订单」「财务」「系统」为可展开一级项，子页面为缩进二级链接；当前页所属分组自动展开
- 影响文件：`admin/admin.css`、`admin/admin.js`、各 `admin/*.html`（除 login）、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端顶部统计卡片
- 修改内容：恢复统计卡片上边框（移除 `border-top: none`），四边线条粗细与颜色一致
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端卡片与表格边框
- 修改内容：线条颜色略加深（`--border-table` → `#E4E8EF`，`--border-light` → `#E8EBF2`），统计卡片、列表表格等边框在白色背景上更易辨认
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端表格与卡片线条
- 修改内容：表头背景调浅为 `#F8F9FB` 以清晰显示网格线；表格/卡片边框统一为更浅的 `#F0F2F6`，去掉卡片阴影，减弱线条扩散与立体感
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端表格表头与筛选区文字
- 修改内容：表头背景略加深为 `#F1F3F7`（数据偶数行仍 `#FAFBFC`）；筛选名称改为 `#222`；下拉默认「请选择」显示为浅灰 `#C5CBD6`，选中后恢复正文色
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端内容区与筛选区间距
- 修改内容：主内容区背景改为纯白 `#FFFFFF`；筛选项横向间距增至 28px、行间距 14px，标签与输入框间距 10px，操作按钮区左侧留白
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端各列表页筛选区
- 修改内容：去掉「筛选条件」标题与白色卡片背景，筛选行平铺融入页面底；标签改为行内置于输入框前（搜索框等仅用 placeholder）；保留与表格卡片的间距
- 影响文件：`admin/admin.css`、7 个列表页 HTML、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端各列表页筛选区
- 修改内容：筛选条件独立为 `filter-card` 板块，与表格 `content-card` 间隔 12px；优化筛选表单网格布局、标签/输入框/搜索按钮样式；同步 lock-manage、enterprise-audit、enterprise-list、order-manage、invoice-manage、product-manage、logistics-manage
- 影响文件：`admin/admin.css`、上述 7 个 HTML、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端列表表格表头
- 修改内容：表头作为表格首行，背景色与偶数行统一为 `#fafbfc`，行高/内边距/正文字号与数据行一致，仅保留加粗区分列名；全表斑马纹奇数行白底、偶数行浅灰
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端列表表格
- 修改内容：表格增加外框（`border-color`）与单元格内框网格线（`border-light`），统一应用于全部 `data-table` 列表
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端列表表格表头
- 修改内容：修复列表表头样式——恢复灰底表头（#f1f5f9 / #F3F6FB）、表头 13px 加粗与内容 14px 层级区分、合理内边距；参考图列表恢复斑马纹；操作列/序号列表头右对齐与居中；筛选区浅灰底
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端左侧菜单
- 修改内容：侧栏还原为上午企业服务端蓝白风格——实心蓝底 `#2563eb`、宽度 232px、横向品牌区（36px 图标）、菜单项 14px 圆角块、选中态白底蓝字带阴影；撤销 UI-x 渐变窄栏样式
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端全局样式
- 修改内容：整体字号由 12px 基准上调为 14px 正文、13px 辅助、12px 角标；标题/统计数字同步放大（18px/24px）；表格、按钮、筛选、侧栏菜单等统一走 CSS 变量，消除残留硬编码小字号
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端全局样式（`admin.css`）
- 修改内容：按 `docs/UI-x.md` 规范统一政务后台视觉——浅灰蓝页面底、蓝渐变窄侧栏、白底选中菜单、52px 顶栏、左侧色条统计卡（72px/18px 数字）、紧凑筛选（30px 控件）、12px 高密度表格与政务蓝主色
- 影响文件：`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端 CA 锁管理列表、全局侧栏与统计卡片样式
- 修改内容：参照企业服务端参考图调整 UI——深蓝侧栏+蓝色高亮菜单、渐变统计卡片、橙色说明条与操作条（+ 新增 CA 锁）、筛选面板与斑马纹列表（序号、双行锁号/企业、合并有效期列）
- 影响文件：`admin/lock-manage.html`、`admin/admin.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端 CA 锁管理列表、新增页、已入库企业详情
- 修改内容：列表页增加「新增 CA 锁」入口；新增 lock-add.html 支持后台录入（翔晟手填8位锁号、新疆 CA 自动生成标识）；企业详情「录入/维护锁信息」跳转新增页并预选企业
- 影响文件：`admin/lock-manage.html`、`admin/lock-add.html`、`admin/enterprise-detail.html`、`admin/admin.css`、`index.html`、`docs/design-requirements.md`、`docs/pc-admin-design.md`、`docs/change-log.md`、`docs/todo.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端 CA 锁管理列表、详情、已入库企业详情
- 修改内容：已停用状态的锁支持「启用」操作；启用后按有效期自动恢复为正常、即将到期或已过期，并记录办理轨迹
- 影响文件：`admin/lock-manage.html`、`admin/lock-detail.html`、`admin/enterprise-detail.html`、`docs/design-requirements.md`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端 CA 锁管理列表
- 修改内容：表格新增「更新时间」列（精确到分）；列表默认按更新时间倒序排列；停用操作同步刷新更新时间
- 影响文件：`admin/lock-manage.html`、`docs/design-requirements.md`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：管理端 CA 锁管理
- 修改内容：新增 CA 锁详情页（基本信息、办理轨迹、关联订单、停用）与编辑页（按来源区分可编辑字段）；列表页查看/编辑/停用按钮跳转对应页面
- 影响文件：`admin/lock-manage.html`、`admin/lock-detail.html`、`admin/lock-edit.html`、`admin/admin.css`、`index.html`、`docs/design-requirements.md`、`docs/pc-admin-design.md`、`docs/change-log.md`、`docs/todo.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08
- 修改内容：列表延续说明去除价格；详情页布局与新购对齐（轮播、送至/选择/数量/快递/说明）；选择固定「延续 一年服务费 200元」，数量仍为延续年数，说明字段解释选几年
- 影响文件：`miniapp/product.html`、`miniapp/product-detail.html`、`miniapp/product-apply.html`、`miniapp/common.css`、`docs/design-decisions.md`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：新疆 CA 延续商品详情与办理子流程
- 修改内容：延续业务定价 ¥200/年；商品详情页数量改为延续年限（1–5 年），隐藏地址与快递；办理/成功/订单页同步展示年限与金额，支付后状态为「待办理」
- 影响文件：`miniapp/product-detail.html`、`miniapp/product-apply.html`、`miniapp/product-apply-success.html`、`miniapp/product.html`、`miniapp/mine-orders.html`、`miniapp/mine-order-detail.html`、`miniapp/mine-invoice-apply.html`、`miniapp/common.css`、`docs/design-decisions.md`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：管理端 CA 锁相关页、小程序锁展示、设计文档
- 修改内容：CA 锁展示字段「CA锁号」统一改为「CA锁号/名称」；新疆 CA 示例改为企业名称+六位随机数，翔晟 CA 示例改为8位纯数字锁号
- 影响文件：`admin/enterprise-detail.html`、`admin/lock-manage.html`、`admin/dashboard.html`、`admin/product-manage.html`、`miniapp/enterprise-cert-detail.html`、`miniapp/product-apply.html`、`miniapp/product-detail.html`、`miniapp/product-apply-success.html`、`miniapp/mine-orders.html`、`miniapp/mine-order-detail.html`、`docs/design-decisions.md`、`docs/pc-admin-design.md`、`docs/design-requirements.md`、`docs/design-requirements-v.md`、`docs/ui-prompts/gpt-image2-miniapp-all-pages.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：管理端全站顶栏
- 修改内容：「退出」链接由 `login.html` 改为返回 `index.html`
- 影响文件：各 `admin/*.html`、`docs/design-decisions.md`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：已入库企业详情
- 修改内容：顶部统计卡片改为认证授权记录/CA锁/商品购买记录三卡片（去除最早入库）；去除「关联办件」按钮；CA锁操作列停用与查看按钮互换位置
- 影响文件：`admin/enterprise-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：已入库企业详情 · 企业 CA 锁
- 修改内容：CA 锁表格新增操作列（查看轨迹弹窗、停用）；轨迹展示新办/延续/停用/过期事件
- 影响文件：`admin/enterprise-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：已入库企业详情
- 修改内容：明确企业 CA 锁按锁号唯一展示（延续更新有效期不新增行）；商品购买记录新增购买人微信ID；调整 id=1 示例使延续订单与锁 XJCA20240002 对应
- 影响文件：`admin/enterprise-detail.html`、`docs/pc-admin-design.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：已入库企业详情
- 修改内容：去除顶部「有效授权人」统计卡片；新增「商品购买记录」模块（展示该企业全部已支付订单）
- 影响文件：`admin/enterprise-detail.html`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：已入库企业列表与详情
- 修改内容：列表企业名称与信用代码分列；详情「认证授权记录」明确按每次认证通过一条记录展示（同一人重新认证不合并），新增手机号与认证通过日期字段
- 影响文件：`admin/enterprise-list.html`、`admin/enterprise-detail.html`、`docs/pc-admin-design.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：已入库企业列表与详情
- 修改内容：筛选仅保留企业名称与信用代码；详情摘要改为四格卡片布局避免字段混淆；企业 CA 锁表格新增「入库/更新日期」
- 影响文件：`admin/enterprise-list.html`、`admin/enterprise-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：已入库企业列表与详情
- 修改内容：优化筛选区两行六列布局；列表合并企业名称与信用代码、新增「有效CA锁数」列并调整数值列对齐；详情页改为顶栏摘要 + 表格展示已认证账号与 CA 锁
- 影响文件：`admin/enterprise-list.html`、`admin/enterprise-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：已入库企业（原已认证企业）
- 修改内容：菜单更名为「已入库企业」；列表改为曾经有过认证记录的全部企业，字段调整为 CA 锁数量/即将到期/是否存在有效授权人/最早入库日期；详情页对照 `enterprise-cert-detail.html` 三卡片结构（企业信息、已认证账号、企业 CA 锁），展示全部历史人员与锁记录
- 影响文件：`admin/enterprise-list.html`、`admin/enterprise-detail.html`、`admin/admin.css`、各 admin 侧栏、`index.html`、`docs/pc-admin-design.md`、`docs/design-decisions.md`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是（管理端「已入库企业」与用户端「已认证企业」语义区分）

## 2026-06-08

- 修改页面：已认证企业（新增列表页、改造详情页）
- 修改内容：新增 `enterprise-list.html` 作为侧栏「已认证企业」入口（统计、筛选、企业列表）；`enterprise-detail.html` 改为从列表「查看详情」进入的单企业页（基础信息、已认证账号、CA 锁）；全站侧栏链接指向列表页
- 影响文件：`admin/enterprise-list.html`、`admin/enterprise-detail.html`、`admin/admin.css`、各 admin 页面侧栏、`index.html`、`docs/pc-admin-design.md`、`docs/todo.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：办件审核详情
- 修改内容：已办结办件（已通过/审核未通过）进入详情时移除「审核通过」「审核未通过」按钮及人工审核区；面包屑改为「办件详情」
- 影响文件：`admin/cert-case-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：认证办件审核列表
- 修改内容：已审核及全部页签下，已通过/审核未通过办件操作列改为「查看」；仅待审核办件显示「审核」按钮
- 影响文件：`admin/enterprise-audit.html`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：办件审核详情
- 修改内容：移除「取消」「查看已认证企业」按钮；底部操作栏 fixed 固定于主内容区底部；新增「查看历史办件」按钮及申请人历史办件弹窗（按身份证号汇总，当前办件高亮）
- 影响文件：`admin/cert-case-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：办件审核详情
- 修改内容：左右分栏改为各半；办件轨迹移至左栏最后；人工审核下方新增「内部备注」模块；底部操作栏去重——仅保留一个「返回列表」，待审核为「审核未通过/审核通过」，驳回确认中为「取消/确认未通过」，已通过显示「查看已认证企业」
- 影响文件：`admin/cert-case-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：办件审核详情
- 修改内容：右侧附件区加宽并升级为文档查看器组件——顶部附件页签、PDF 风格工具栏（缩放/旋转/全展开/全屏/下载/打印等）；默认全展开纵向堆叠各附件，单页模式支持左右切换
- 影响文件：`admin/cert-case-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：办件审核详情
- 修改内容：内容区改为左右分栏——左侧结构化信息（摘要、轨迹、企业/认证/申请人、人工审核），右侧附件预览面板内直接堆叠展示营业执照与授权书，无需逐个点击打开；窄屏下改为上下布局
- 影响文件：`admin/cert-case-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：认证办件审核、办件审核详情（新增）
- 修改内容：列表列调整为序号/办件编号/企业+信用代码/申请人姓名+身份证号；操作改为「审核」按钮；筛选支持关键词（编号、企业、代码、申请人、身份证）及提交时间范围；新增 `cert-case-detail.html`（轨迹、资料只读、资料预览、人工审核通过/未通过）
- 影响文件：`admin/enterprise-audit.html`、`admin/cert-case-detail.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/todo.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：认证办件审核
- 修改内容：列表增加页签「待审核 / 已审核 / 全部」，默认待审核；已审核含已通过与审核未通过；移除冗余认证状态下拉；补充演示数据与页签筛选脚本
- 影响文件：`admin/enterprise-audit.html`、`admin/admin.css`、`docs/pc-admin-design.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：PC 管理端全部业务页 + admin.css
- 修改内容：参考企业服务端蓝白后台风格重构 UI——蓝色侧栏（白底选中态）、顶栏面包屑与用户区、统计卡片顶色条、content-card 表格容器、彩色 status-text、操作列文字链；统一分组菜单；认证办件审核页增加概览统计与办件编号列
- 影响文件：`admin/admin.css`、`admin/dashboard.html`、`admin/enterprise-audit.html`、`admin/enterprise-detail.html`、`admin/lock-manage.html`、`admin/product-manage.html`、`admin/order-manage.html`、`admin/logistics-manage.html`、`admin/invoice-manage.html`、`docs/pc-admin-design.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（管理端视觉规范）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：文档
- 修改内容：基于小程序 22 页完成态，新增 `docs/pc-admin-design.md` 梳理 PC 管理端 IA、小程序对照、分模块规格与两期实施计划；更新 `design-requirements.md` 管理端菜单摘要、`design-decisions.md`、`todo.md`
- 影响文件：`docs/pc-admin-design.md`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/todo.md`、`docs/change-log.md`
- 是否影响长期需求：是（管理端迭代主参考文档）
- 是否新增设计决策：是（认证办件审核、详情页、菜单重组）

## 2026-06-08

- 修改页面：商品购买、翔晟 CA 锁购买说明
- 修改内容：新增 `product-xs-guide.html` 翔晟 CA 锁新购购买说明页（服务说明、三步办理渠道、材料参考、温馨提示、底部咨询客服）；商品列表「查看说明」改为跳转该页
- 影响文件：`miniapp/product-xs-guide.html`、`miniapp/product.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（补充翔晟 CA 说明型商品子页面需求）
- 是否新增设计决策：是（翔晟 CA 购买说明页为纯指引，不支持在线购买）

## 2026-06-08

- 修改页面：我的
- 修改内容：用户信息示例调整为已获取微信登录状态（昵称、头像）；副文案改为「已通过微信登录」
- 影响文件：`miniapp/mine.html`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：否（演示态说明）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：我的、关于平台（新增）
- 修改内容：用户信息改为微信授权头像/昵称，不展示姓名与手机号；移除「我的」咨询客服；新增 `mine-about.html`（平台简介、可办业务、服务说明、协议、版本）
- 影响文件：`miniapp/mine.html`、`miniapp/mine-about.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（我的页与关于平台）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：企业认证记录列表
- 修改内容：列表卡片移除未通过原因；「查看详情」各状态统一位置与样式；「重新申请」改为左下角文字链，弱化展示
- 影响文件：`miniapp/mine-cert-records.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：否（列表 UI 调整）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：企业认证记录、认证办件详情
- 修改内容：记录页改为展示全部办件（新增「已通过」Tab 与天山/恒远演示数据）；移除待审核办件的前序关联说明；每条办件独立展示办件编号
- 影响文件：`miniapp/mine-cert-records.html`、`miniapp/mine-cert-record-detail.html`、`miniapp/enterprise-cert-form.html`、`miniapp/enterprise.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（办件列表定位修正）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：企业认证记录、认证办件详情、企业认证、填写认证资料、系统智能初审、提交成功
- 修改内容：人工审核未通过办件直接结束，移除原办件「修改资料/重新提交」；改为「重新申请」发起新办件；丝路能源演示为前序办件已结束 + 新办件待审核两条记录
- 影响文件：`miniapp/mine-cert-records.html`、`miniapp/mine-cert-record-detail.html`、`miniapp/enterprise.html`、`miniapp/enterprise-cert-form.html`、`miniapp/enterprise-cert-review.html`、`miniapp/enterprise-cert-success.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（办件生命周期规则）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：企业认证记录、认证申请详情、企业认证、管理端企业认证审核
- 修改内容：企业认证「已驳回」统一改为「审核未通过」；新增丝路能源「退回后重新提交」演示数据（列表待审核 + 详情办件轨迹含审核未通过与重新提交节点）
- 影响文件：`miniapp/mine-cert-records.html`、`miniapp/mine-cert-record-detail.html`、`miniapp/enterprise.html`、`miniapp/common.css`、`admin/enterprise-audit.html`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（状态文案与演示数据）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：认证申请详情
- 修改内容：详情页改为与提交页一致的只读表单结构（企业基本信息、认证信息、申请人信息、认证资料）；新增办件轨迹时间线
- 影响文件：`miniapp/mine-cert-record-detail.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是（详情页信息结构完善）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：我的、企业认证记录（新增）、认证申请详情（新增）、企业认证、提交成功
- 修改内容：「我的」业务列表「企业认证记录」接入 `mine-cert-records.html`（Tab 筛选、申请卡片、驳回修改资料）；新增 `mine-cert-record-detail.html`（状态、驳回说明、申请/申请人信息）；企业认证页「全部记录」及提交成功页链至认证记录列表
- 影响文件：`miniapp/mine.html`、`miniapp/mine-cert-records.html`、`miniapp/mine-cert-record-detail.html`、`miniapp/enterprise.html`、`miniapp/enterprise-cert-success.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`、`docs/todo.md`
- 是否影响长期需求：是（新增企业认证记录子流程）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：我的、收货地址管理（新增）
- 修改内容：「我的」业务列表新增「收货地址」入口；新增 `mine-addresses.html`（列表、设为默认、编辑、删除）与 `mine-address-form.html`（新增/编辑）；与商品详情页共用 `sessionStorage.userAddresses`
- 影响文件：`miniapp/mine.html`、`miniapp/mine-addresses.html`、`miniapp/mine-address-form.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`、`docs/todo.md`
- 是否影响长期需求：是（新增收货地址管理子流程）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：发票管理、发票详情
- 修改内容：移除发票管理相关页面对订单详情页的跳转；关联订单改为只读展示
- 影响文件：`miniapp/mine-invoices.html`、`miniapp/mine-invoice-detail.html`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：否（交互简化）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：发票管理、填写开票信息、订单详情、发票详情
- 修改内容：发票管理改为以订单为主体展示（含未开票）；卡片展示订单编号/商品/时间/金额/发票状态；页内勾选+底部「去开票」；申请页简化为仅填发票信息
- 影响文件：`miniapp/mine-invoices.html`、`miniapp/mine-invoice-apply.html`、`miniapp/mine-order-detail.html`、`miniapp/mine-invoice-detail.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（发票管理交互重构）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：申请开票、发票管理列表
- 修改内容：移除开票企业与已认证企业关联；发票抬头、税号改为用户手动填写；开票仅与订单关联，已申请开票的订单不可再选
- 影响文件：`miniapp/mine-invoice-apply.html`、`miniapp/mine-invoices.html`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（开票规则修正）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：申请开票、发票管理列表
- 修改内容：取消开票企业须与订单办理企业一致及跨企业不可多选限制；新增独立「选择开票企业」；已有已开票记录的企业不可再选为抬头
- 影响文件：`miniapp/mine-invoice-apply.html`、`miniapp/mine-invoices.html`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（开票规则调整）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：申请开票、发票详情、发票管理列表
- 修改内容：申请开票改为多选勾选，支持全选与同一企业多笔订单合并提交；已选订单汇总与底部合计；发票详情与列表展示多笔关联订单
- 影响文件：`miniapp/mine-invoice-apply.html`、`miniapp/mine-invoice-detail.html`、`miniapp/mine-invoices.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（开票申请规则扩展）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：发票管理 mine-invoices.html
- 修改内容：修复顶栏「申请开票」按钮因 btn-primary 全宽导致布局换行；卡片表头改为短标题（发票类型）+ 状态徽章，企业名称移至副标题；补充 page-mine-invoices 与 order-card-head 布局样式
- 影响文件：`miniapp/mine-invoices.html`、`miniapp/common.css`、`docs/change-log.md`
- 是否影响长期需求：否（UI 修复）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：发票管理（新增列表/申请/详情）、我的、订单详情、管理端发票管理
- 修改内容：小程序发票管理子流程：`mine-invoices.html`（Tab 筛选 + 开票记录）、`mine-invoice-apply.html`（选订单、普票/专票、邮箱提交）、`mine-invoice-detail.html`（状态、驳回说明、下载）；已完成订单可「申请开票」或「查看发票」；管理端发票页补充说明与发票类型列
- 影响文件：`miniapp/mine-invoices.html`、`miniapp/mine-invoice-apply.html`、`miniapp/mine-invoice-detail.html`、`miniapp/mine.html`、`miniapp/mine-order-detail.html`、`miniapp/common.css`、`admin/invoice-manage.html`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`、`docs/todo.md`
- 是否影响长期需求：是（新增发票管理子流程）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：物流助手（新增）、订单管理、工作台、订单详情、我的订单、支付成功、管理端各页侧边栏
- 修改内容：接入微信物流助手 + 顺丰电子面单流程；新增 `logistics-manage.html` 支持批量获取运单号与打印面单；移除手动录入快递单号；用户侧展示物流轨迹与微信通知提示；签收自动完成订单
- 影响文件：`admin/logistics-manage.html`、`admin/order-manage.html`、`admin/dashboard.html`、`admin/admin.css`、`admin/*.html`（侧边栏）、`miniapp/mine-order-detail.html`、`miniapp/mine-orders.html`、`miniapp/product-apply-success.html`、`miniapp/common.css`、`index.html`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（物流发货流程重构）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：我的订单、订单详情、支付成功、订单填写、管理端订单管理
- 修改内容：用户侧订单仅展示支付成功后记录，状态改为待邮寄 / 已邮寄 / 已完成（移除待支付）；已邮寄订单支持「确认收货」，并说明 15 日未确认自动完成；后台改为录入快递单号 + 标记完成；支付成功页状态改为「待邮寄」
- 影响文件：`miniapp/mine-orders.html`、`miniapp/mine-order-detail.html`、`miniapp/product-apply-success.html`、`miniapp/product-apply.html`、`miniapp/common.css`、`admin/order-manage.html`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（订单状态与完成规则修正）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：我的订单、订单详情、我的
- 修改内容：新增 `mine-orders.html`（状态 Tab + 订单卡片列表）与 `mine-order-detail.html`（状态横幅、办理进度、订单/申请人信息）；「我的」入口跳转订单列表
- 影响文件：`miniapp/mine-orders.html`、`miniapp/mine-order-detail.html`、`miniapp/mine.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`、`docs/todo.md`
- 是否影响长期需求：是（新增我的订单子流程页面）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：订单填写 product-apply.html
- 修改内容：底部改为应付金额 +「立即支付」；点击直接弹出微信支付密码输入界面（6 位数字键盘），输满后跳转支付成功页
- 影响文件：`miniapp/product-apply.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：否（支付交互细化）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：订单填写、支付成功、商品详情
- 修改内容：底部按钮改为「微信支付 ¥金额」并调起微信支付弹层；支付成功后跳转结果页，展示订单编号、支付时间与已支付待处理状态；延续商品详情写入价格供订单页使用
- 影响文件：`miniapp/product-apply.html`、`miniapp/product-apply-success.html`、`miniapp/product-detail.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（支付交互流程）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：订单填写 product-apply.html
- 修改内容：企业与申请人模块提示文案改为面向用户的说明用语
- 影响文件：`miniapp/product-apply.html`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：订单填写 product-apply.html
- 修改内容：办理人与所选企业一对一只读展示，移除微信账号展示与办理人单选；企业列表说明改为展示当前账号下已认证且授权有效的企业
- 影响文件：`miniapp/product-apply.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（办理人规则修正）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：订单填写 product-apply.html
- 修改内容：申请人改为所选企业已认证账号（随企业联动）；补充微信账号说明（仅昵称/头像）；底部新增支付方式模块，默认选中微信支付
- 影响文件：`miniapp/product-apply.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（办理人与支付规则）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：小程序企业认证页
- 修改内容：已认证企业列表信用代码单行完整展示；认证关系/CA锁/即将到期同一行且数值着色；认证申请记录移除「授权已过期」条目，记录区仅保留待审核与已驳回申请，并补充信用代码与申请时间
- 影响文件：`miniapp/enterprise.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是（申请记录范围与列表信用代码展示规则）
- 是否新增设计决策：是

## 2026-06-08

- 修改页面：小程序商品购买页（回退）、企业认证页
- 修改内容：回退 product.html 误改的字号/位置微调，恢复上一版商品购买样式；将 UI 设计稿对齐调整应用到 enterprise.html——核心卡片左右布局、提示条、已认证企业与申请记录横向列表及字号位置
- 影响文件：`miniapp/common.css`、`miniapp/enterprise.html`、`docs/change-log.md`
- 是否影响长期需求：否（企业认证视觉还原，业务文案与跳转不变）
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：小程序商品购买页
- 修改内容：对照 UI 设计稿微调字号与位置——提示条浅蓝底 12px、标题 17px、标签 10px、说明 12px、插图 84px 无底色、卡片内边距与按钮圆角对齐设计稿
- 影响文件：`miniapp/common.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否
- 备注：此条为误改 product.html，已于同日回退并迁移至 enterprise.html

## 2026-06-08

- 修改页面：小程序四个 Tab 主页面（首页、企业认证、商品购买、我的）
- 修改内容：底部 Tab 栏背景延伸至 Home Indicator 区域，消除滚动时底部空行穿模；滚动区内边距与底栏高度对齐
- 影响文件：`miniapp/common.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：小程序商品购买页
- 修改内容：商品列表下移，缩短蓝色顶栏渐变高度，避免白色商品卡片与表头重叠
- 影响文件：`miniapp/common.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-08

- 修改页面：小程序商品购买页
- 修改内容：按 UI 设计参照重构布局——渐变顶栏、喇叭提示条、独立商品卡片（左图占位 + 标签 + 说明 + 按钮 + 右箭头）
- 影响文件：`miniapp/product.html`、`miniapp/common.css`、`docs/change-log.md`
- 是否影响长期需求：否（视觉还原，业务文案与跳转逻辑不变）
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：商品详情底部栏
- 修改内容：「立即办理」改为「立即购买」；底部左侧增加联系客服图标；列表页按钮同步更名
- 影响文件：`miniapp/product-detail.html`、`miniapp/product.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：商品详情布局分区
- 修改内容：价格+商品名单独成区；地址、型号、数量、快递、说明合并为「购买选项」模块
- 影响文件：`miniapp/product-detail.html`、`miniapp/common.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：商品页地址与数量（淘宝式）
- 修改内容：
  - 商品详情页顶部地址栏：展示/选择地址，底部弹层新增地址；数量步进器 1～3 把
  - 无地址时拦截「立即办理」并引导添加
  - 订单页改为订单信息只读确认，移除重复的地址/数量/规格编辑
- 影响文件：`miniapp/product-detail.html`、`miniapp/product-apply.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是

## 2026-06-05

- 修改页面：收货地址设计
- 修改内容：
  - 详情页「送至」改为占位提示，不展示虚假地址
  - 订单页新增收货地址模块：选择已保存地址或新增填写
  - 提交成功页展示收货信息
- 影响文件：`miniapp/product-detail.html`、`miniapp/product-apply.html`、`miniapp/product-apply-success.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是

## 2026-06-05

- 修改页面：商品规格组合定价
- 修改内容：
  - 新购改为规格+配送组合选项（4 档）：一年包邮 ¥430、三年包邮 ¥730、一年到付 ¥400、三年到付 ¥700
  - 详情页与订单页价格随选择联动；订单页展示订单金额；成功页展示订单金额
- 影响文件：`miniapp/product-detail.html`、`miniapp/product-apply.html`、`miniapp/product-apply-success.html`、`miniapp/common.css`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：商品规格与配送方式
- 修改内容：
  - 「新开户」改为「新锁」；规格为「新锁 含一年服务费」「新锁 含三年服务费」
  - 新购支持选择顺丰包邮/顺丰到付（默认顺丰包邮）；订单页可再次确认
  - 提交成功页展示商品规格与配送方式
- 影响文件：`miniapp/product-detail.html`、`miniapp/product-apply.html`、`miniapp/product-apply-success.html`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：商品详情页轮播与 UI 参照
- 修改内容：
  - 主图轮播改为 transform 方案，支持鼠标/触摸拖拽切换，每 2 秒自动轮播
  - 右侧 UI 设计参照恢复为待挂载占位（商品主图不属于 UI 设计稿）
- 影响文件：`miniapp/product-detail.html`、`miniapp/common.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：商品详情页主图轮播
- 修改内容：
  - 将 `CA-商品图1~3.png` 复制至 `assets/product/xjca-new-banner-1~3.png`
  - 新购商品详情轮播替换为真实主图；延续商品轮播仍为占位
- 影响文件：`assets/product/xjca-new-banner-1.png`、`assets/product/xjca-new-banner-2.png`、`assets/product/xjca-new-banner-3.png`、`miniapp/product-detail.html`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：商品详情页图片占位
- 修改内容：
  - 主图改为可滑动轮播占位（新购 3 张、延续 2 张）；详情区改为长图占位
  - 占位显示推荐尺寸与文件名；图片放入 `assets/product/` 后自动加载，缺失时仍显示占位
- 影响文件：`miniapp/product-detail.html`、`miniapp/common.css`、`assets/product/.gitkeep`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：商品详情页
- 修改内容：
  - 新增 `product-detail.html`：淘宝式简化商品页（主图、价格、规格、详情长图、底部立即办理）
  - `product.html`「立即办理」改为进入商品详情；详情页再进入 `product-apply.html` 订单填写
  - 新增 `assets/product/xjca-new-cover.png` 商品主图；新增 `.page-product-detail` 等样式
- 影响文件：`miniapp/product.html`、`miniapp/product-detail.html`、`miniapp/product-apply.html`、`miniapp/common.css`、`assets/product/xjca-new-cover.png`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是

## 2026-06-05

- 修改页面：商品购买及办理子流程
- 修改内容：
  - `product.html` 移除 CA 锁补办；新疆 CA 新购/延续按钮改为「立即办理」
  - 新增 `product-apply.html`（新购选企业与数量；延续另选锁号）、`product-apply-success.html`
  - 新增 `.btn-apply`、`.apply-option-*` 样式
- 影响文件：`miniapp/product.html`、`miniapp/product-apply.html`、`miniapp/product-apply-success.html`、`miniapp/common.css`、`admin/product-manage.html`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是

## 2026-06-05

- 修改页面：已认证企业详情
- 修改内容：演示数据每家已认证企业增加第二个已认证账号
- 影响文件：`miniapp/enterprise-cert-detail.html`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：已认证企业详情
- 修改内容：重构为三卡片——企业信息（信用代码完整）、已认证账号、企业 CA 锁；移除查看/办理延续按钮，锁信息本页直接展示
- 影响文件：`miniapp/enterprise-cert-detail.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是

## 2026-06-05

- 修改页面：已认证企业详情
- 修改内容：
  - 新增 `enterprise-cert-detail.html`：企业信息、认证人、CA 锁概况与列表
  - `enterprise.html`「查看详情」跳转详情页（`?id=1` / `?id=2` 对应两家演示企业）
- 影响文件：`miniapp/enterprise-cert-detail.html`、`miniapp/enterprise.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是

## 2026-06-05

- 修改页面：企业认证子流程
- 修改内容：
  - 新增 `enterprise-cert-review.html` 系统智能初审页（五项校验、进度动画、通过/未通过分流）
  - 表单提交改为进入初审；核查当前账号下企业是否已有有效认证（演示：信用代码 `91650100MA77XXXX02` 触发重复）
  - 初审通过后确认提交至 `enterprise-cert-success.html`
- 影响文件：`miniapp/enterprise-cert-form.html`、`miniapp/enterprise-cert-review.html`、`miniapp/enterprise-cert-success.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是

## 2026-06-05

- 修改页面：企业认证填写资料页
- 修改内容：授权截至默认期限由一年改为三个月
- 影响文件：`miniapp/enterprise-cert-form.html`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：企业认证填写资料页
- 修改内容：授权起始固定为当前日期，只读展示不可点选修改
- 影响文件：`miniapp/enterprise-cert-form.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：企业认证填写资料页
- 修改内容：适度回调紧凑布局，恢复邮箱/验证码/认证关系/授权期限等提示文案；保留认证关系横排与认证信息合并卡片
- 影响文件：`miniapp/enterprise-cert-form.html`、`miniapp/common.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：企业认证子流程、企业认证列表、管理端审核列表
- 修改内容：
  - 认证表单新增授权期限（起始默认当天、截至默认一年可改），下载授权书模板带入期限
  - 已认证企业展示授权期限与「授权有效」状态；超期记录仅在认证申请记录中展示「授权已过期」
  - 管理端审核列表增加授权期限列
- 影响文件：`miniapp/enterprise-cert-form.html`、`miniapp/enterprise-cert-success.html`、`miniapp/enterprise.html`、`miniapp/common.css`、`admin/enterprise-audit.html`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是

## 2026-06-05

- 修改页面：企业认证填写资料页及相关列表
- 修改内容：
  - 去除顶部驳回原因提示、去除经办人身份证附件
  - 认证关系调整为法定代表人 / 企业经办人 / 授权代办人
  - 小程序列表与管理端审核/详情页认证关系文案同步
- 影响文件：`miniapp/enterprise-cert-form.html`、`miniapp/enterprise.html`、`miniapp/common.css`、`admin/enterprise-audit.html`、`admin/enterprise-detail.html`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：是

## 2026-06-05

- 修改页面：企业认证填写资料页
- 修改内容：材料「查看示例」弹窗改为在手机壳内居中展示，不再覆盖整页视口
- 影响文件：`miniapp/enterprise-cert-form.html`、`miniapp/common.css`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：企业认证填写资料页
- 修改内容：
  - 企业基本信息补充法人姓名、法人身份证号、法人手机号
  - 申请人信息补充身份证号、短信验证码、邮箱
  - 认证资料改为营业执照盖章扫描件、经办人身份证、企业授权书（下载模板 + 查看示例弹层）
- 影响文件：`miniapp/enterprise-cert-form.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：企业认证子流程（新增/修改资料、提交成功）
- 修改内容：
  - 新增 `enterprise-cert-form.html`：企业信息、认证关系、申请人、材料上传、底部提交
  - 新增 `enterprise-cert-success.html`：提交成功与待审核状态展示
  - `enterprise.html`「新增认证」「修改资料」改为页面跳转；代办人员显示授权委托书上传
- 影响文件：`miniapp/enterprise-cert-form.html`、`miniapp/enterprise-cert-success.html`、`miniapp/enterprise.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（企业认证后续页面流程）
- 是否新增设计决策：是

## 2026-06-05

- 修改页面：小程序端四个 Tab 页
- 修改内容：UI 设计稿参照图由 `docs/` 迁至 `assets/ui-reference/`，并更新各页 `img` 路径
- 影响文件：`assets/ui-reference/*.png`、`miniapp/*.html`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：小程序端四个 Tab 页
- 修改内容：左侧预览栏标题由「页面演示」改为「产品原型设计」
- 影响文件：`miniapp/home.html`、`miniapp/enterprise.html`、`miniapp/product.html`、`miniapp/mine.html`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：小程序企业认证页
- 修改内容：双状态 UI 参照改为右侧横向铺开——「UI 设计参照 · 有数据」与「UI 设计参照 · 无数据」并排两栏
- 影响文件：`miniapp/enterprise.html`、`miniapp/common.css`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：是（多状态参照写法）

## 2026-06-05

- 修改页面：小程序我的页
- 修改内容：UI 设计参照挂载 `docs/4-我的.png`
- 影响文件：`miniapp/mine.html`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：小程序商品购买页
- 修改内容：UI 设计参照挂载 `docs/3-商品购买.png`
- 影响文件：`miniapp/product.html`、`docs/change-log.md`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-05

- 修改页面：小程序端四个 Tab 页
- 修改内容：
  - 统一左右对照预览：左「产品原型设计」+ 右「UI 设计参照」，左上「返回入口」
  - 首页已挂载 `docs/1-微信首页.png`；其余三页右侧为「设计稿待挂载」占位，待提供图后替换为 `img`
  - 新页规范写入 `design-decisions.md`
- 影响文件：`miniapp/*.html`、`miniapp/common.css`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（小程序页预览壳规范，不改变业务内容）
- 是否新增设计决策：是

## 2026-06-03

- 修改页面：Figma 原型（小程序首页）
- 修改内容：通过 Figma MCP 新建文件「CA锁服务平台-小程序首页」，按 `miniapp/home.html` 绘制 402×874 首页 Frame（渐变顶栏、四张白卡片、底部 Tab）
- 影响文件：无代码变更；Figma 文件 `https://www.figma.com/design/FKR32zbyvsB9sIOaPZDEOA`
- 是否影响长期需求：否
- 是否新增设计决策：否

## 2026-06-03

- 修改页面：小程序企业认证页
- 修改内容：
  - 按 UI 提示词重构 `enterprise.html`：渐变顶栏、核心「新增企业认证」卡片（盾牌+勾选图标）、紧凑提示条
  - 已认证企业列表结构化展示（营业执照/人员/钥匙线性图标 + 已认证标签 + 查看详情）
  - 认证申请记录带待审核/已驳回状态图标，驳回记录保留「修改资料」按钮
  - 新增 `page-sub`、企业认证相关样式至 `common.css`
- 影响文件：`miniapp/enterprise.html`、`miniapp/common.css`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（企业认证页视觉规范）
- 是否新增设计决策：是

## 2026-06-03

- 修改页面：小程序首页
- 修改内容：
  - 按 UI 设计提示词重构首页，移除 AI 生成参考图 `banner-hero.png`
  - 第一张卡片改为业务介绍 + 盾牌/钥匙/证书线性 SVG 图标装饰
  - 账号概况保留三列统计与一条橙色到期提醒，移除「查看全部提醒」
  - 办理流程改为纵向步骤条（序号 + 虚线 + 图标 + 说明），四步不含「审核办理」
  - 咨询客服改为说明 + 全宽蓝色主按钮，无常用入口模块
- 影响文件：`miniapp/home.html`、`miniapp/common.css`、`assets/banner-hero.png`（删除）、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（首页视觉与提醒展示方式以 UI 提示词为准）
- 是否新增设计决策：是

## 2026-06-03
- 修改内容：手机预览窗口由 390×844 调整为 iPhone 17 Pro 视口尺寸 402×874 CSS px；圆角与 Home Indicator 比例微调；Tab 栏适配 safe-area
- 影响文件：`miniapp/common.css`、`miniapp/home.html`、`miniapp/enterprise.html`、`miniapp/product.html`、`miniapp/mine.html`、`docs/design-requirements.md`、`docs/design-decisions.md`、`docs/change-log.md`
- 是否影响长期需求：是（目标设备尺寸更新为 iPhone 17 Pro）
- 是否新增设计决策：否

## 2026-06-03
- 修改内容：
  - 按参考图重构 `miniapp/home.html`：渐变顶栏、白色 Hero 卡片（盾牌图标 + 右侧插图）、账号概况三列图标统计、橙色到期提醒条、四步办理流程（序号 + 虚线 + 步骤图标）、横向咨询客服卡片
  - 更新 `miniapp/common.css` 色彩、圆角、阴影、Tab 线性 SVG 图标、底部 Home Indicator
  - 同步 `enterprise.html`、`product.html`、`mine.html` 底部导航样式
  - 新增资源 `assets/banner-hero.png`（Hero 区插图）
- 影响文件：
  - `miniapp/home.html`
  - `miniapp/common.css`
  - `miniapp/enterprise.html`
  - `miniapp/product.html`
  - `miniapp/mine.html`
  - `assets/banner-hero.png`
  - `docs/design-decisions.md`
  - `docs/change-log.md`
- 是否影响长期需求：否（视觉还原，业务模块与文案不变）
- 是否新增设计决策：是（首页 UI 布局以参考图为准，见 `design-decisions.md`）

## 2026-06-03
- 修改内容：
  - 建立多文件 HTML 静态原型：`index.html` 演示入口；`miniapp/` 下 home、enterprise、product、mine 及 `common.css`；`admin/` 下 login、dashboard、enterprise-audit、enterprise-detail、product-manage、order-manage、invoice-manage、lock-manage 及 `admin.css`
  - 小程序 390px 居中、底部 Tab 用 `<a>` 跳转、`alert` 模拟交互
  - 管理端左栏菜单 + 顶栏 + 内容区布局；登录/退出跳转
  - 创建 `.cursor/rules/project-rules.mdc`；初始化 `design-decisions.md`、`todo.md`、`change-log.md`
  - 移除旧版单页方案文件 `styles.css`、`app.js`
- 影响文件：
  - `index.html`
  - `miniapp/*`
  - `admin/*`
  - `assets/.gitkeep`
  - `.cursor/rules/project-rules.mdc`
  - `docs/design-decisions.md`
  - `docs/change-log.md`
  - `docs/todo.md`
- 是否影响长期需求：否（按 `design-requirements.md` 首次实现）
- 是否新增设计决策：是（见 `design-decisions.md`）

## 2026-06-03

- 修改页面：文档维护机制
- 修改内容：根据 `docs/cursor-workflow.md` 建立 Cursor 项目规则，并约定后续每次代码修改同步更新文档
- 影响文件：`.cursor/rules/project-rules.mdc`、`docs/design-decisions.md`、`docs/change-log.md`、`docs/todo.md`
- 是否影响长期需求：否
- 是否新增设计决策：是（修改后必须更新 change-log；条件更新 requirements / decisions / todo）
