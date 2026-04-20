# 查询进阶 - 开窗函数 - 窗口帧 (ROWS BETWEEN)

## 教程

在前几关我们学习了 `RANK() / ROW_NUMBER() / LAG / LEAD / SUM() OVER (ORDER BY ...)` 等开窗函数。它们默认会对 **从第一行到当前行**（或整个分区）进行聚合。

有时候我们希望的并不是“从开头到当前行”，而是 **只取当前行附近的几条** —— 例如：

- 以当前行为中心，取 **前 1 行 + 当前行 + 后 1 行** 做一次平均，得到“滚动平均”
- 取 **前 6 行 + 当前行** 做一次累加，得到“最近 7 天累计”

这就需要用到 **窗口帧（Window Frame）** 语法：

```sql
SELECT
    ...,
    <聚合函数>(col) OVER (
        PARTITION BY ...
        ORDER BY ...
        ROWS BETWEEN <开始> AND <结束>
    ) AS result
FROM t;
```

`<开始>` 和 `<结束>` 可以是：

- `UNBOUNDED PRECEDING` —— 从分区第一行开始
- `N PRECEDING` —— 当前行前面第 N 行
- `CURRENT ROW` —— 当前行
- `N FOLLOWING` —— 当前行后面第 N 行
- `UNBOUNDED FOLLOWING` —— 一直到分区最后一行

常见例子：

```sql
-- 滚动平均：自己 + 前 1 + 后 1
AVG(score) OVER (
    ORDER BY score DESC
    ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING
)

-- 最近 7 条累计
SUM(amount) OVER (
    ORDER BY day
    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
)
```

> 小贴士：开头/结尾的几行因为左右没有足够的数据，窗口会自动 **缩小**。比如用“前 1 后 1” 做平均时，第 1 行只会对“自己 + 后 1”求平均。

## 示例

如果要计算每个学生和其 **分数相邻的前后一人** 的平均分，可以写：

```sql
SELECT
    name,
    score,
    AVG(score) OVER (
        ORDER BY score DESC, id ASC
        ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING
    ) AS moving_avg
FROM student;
```

`ORDER BY score DESC, id ASC` 保证分数相同的情况下顺序稳定。

## 题目

`student` 表的结构如下：

| 字段 | 类型 | 说明 |
| ---- | ---- | ---- |
| id | integer | 学号 |
| name | varchar | 姓名 |
| age | int | 年龄 |
| class_id | bigint | 班级 id |
| score | double | 分数 |
| exam_num | int | 考试次数 |

请编写 SQL 查询，输出每个学生的 **姓名、分数、以及滚动平均分**：

- 以 `score DESC, id ASC` 作为排序依据
- 滚动窗口为 **前 1 行 + 当前行 + 后 1 行**
- 结果列：`name`、`score`、`moving_avg`
- 结果按同样的 `score DESC, id ASC` 顺序返回

> 提示：窗口帧用 `ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING`。
