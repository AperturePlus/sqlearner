# 打工人上下级

## 背景故事

公司 HR 小姐姐正在做一份 **员工手册**：她想在每位员工旁边列出他的 **直属上级**（俗称 “上面的人”），并顺手给每个人的薪资 **贴一张标签**（高 / 中 / 低），方便一眼看清梯队分布。

员工 ID、姓名都在同一张 `employees` 表里，**上级其实也是这张表里的一行**——它的 `id` 被写在下属的 `manager_id` 字段里。所以 HR 小姐姐需要让这张表 **和自己连起来**。

## 数据表

表名：`employees`

| 字段 | 类型 | 说明 |
| ---- | ---- | ---- |
| id | integer | 员工 id |
| name | varchar | 员工姓名 |
| manager_id | integer | 上级员工的 id，CEO 没有上级所以为 NULL |
| salary | decimal | 月薪 |

## 题目

请编写一条 SQL，输出每位员工的信息：

- `name`：员工姓名
- `manager_name`：直属上级姓名；**CEO 没有上级，显示为 `-`**
- `salary_level`：根据 `salary` 划分的薪资档位
  - `salary >= 20000` → `高`
  - `10000 <= salary < 20000` → `中`
  - `salary < 10000` → `低`

> 提示：
> - 用 `employees e LEFT JOIN employees m ON e.manager_id = m.id` 做自连接
> - 用 `COALESCE(m.name, '-')` 把 CEO 的上级显示成 `-`
> - 用 `CASE WHEN ... THEN ... END` 得到薪资档位
