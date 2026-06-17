# Cursor 工作规则

本项目是「CA锁服务平台」HTML 静态原型预览项目。

## 每次开始修改前

请先阅读以下文档：

1. docs/design-requirements.md
2. docs/design-decisions.md
3. docs/change-log.md
4. docs/todo.md

## 修改原则

1. 不要擅自改变已确定的业务逻辑。
2. 不要擅自增加电商化内容，例如购物车、优惠券、积分、余额、促销、销量。
3. 不要在商品购买列表页展示具体价格、年限、配送方式、规格表。
4. 不要在“我的”页面展示已登录标签和业务概况统计卡片。
5. 不要把“申请开票”和“我的发票”拆成两个入口，应统一为“发票管理”。
6. 不要把所有页面写进 index.html。
7. index.html 只作为演示入口页。
8. 小程序端页面放在 miniapp 目录。
9. PC 管理端页面放在 admin 目录。
10. 使用原生 HTML、CSS、少量 JavaScript，不使用 React、Vue 或外部 UI 框架。

## 修改后必须做的事

每次完成修改后，请根据实际情况更新文档：

1. 更新 docs/change-log.md，记录本次修改内容。
2. 如果本次修改改变了当前最终需求，更新 docs/design-requirements.md。
3. 如果本次修改形成了新的设计原则或关键决策，更新 docs/design-decisions.md。
4. 如果产生新的待办事项，更新 docs/todo.md。

## 修改日志格式

请按以下格式追加：

```md
## YYYY-MM-DD
- 修改页面：
- 修改内容：
- 影响文件：
- 是否影响长期需求：
- 是否新增设计决策：

