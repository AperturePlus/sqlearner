# 小店打烊清算

## 背景故事

**阿大的小杂货店** 开了一整天，系统里躺着十来条订单。订单的状态五花八门：有按时付完款的 `paid`，也有顾客临时改主意的 `refunded`，还有下单后一直没付的 `pending`，以及干脆没开始就取消的 `cancelled`。

到了晚上打烊，阿大想要快速看一眼：**每种状态各有多少单、总金额多少**，好决定明天要不要调整策略。

## 数据表

表名：`orders`

| 字段 | 类型 | 说明 |
| ---- | ---- | ---- |
| id | integer | 主键 |
| order_no | varchar | 订单号 |
| status | varchar | 订单状态：`paid` / `refunded` / `cancelled` / `pending` |
| amount | decimal | 订单金额 |
| created_at | varchar | 下单时间 |

## 题目

请帮阿大写一条 SQL，对 `orders` 按 **状态** 分组，统计：

- `status`：订单状态
- `order_count`：该状态下的订单数量
- `total_amount`：该状态下的订单总金额

并按以下顺序排序：

1. `order_count` 从大到小
2. `order_count` 相同则 `status` 字母升序（保证顺序稳定）

> 提示：`GROUP BY status` + `COUNT(*)` + `SUM(amount)`，最后用 `ORDER BY`。
