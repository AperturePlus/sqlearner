# 查询进阶 - 自连接 + CASE WHEN

## 教程

**自连接（self join）** 是指 **一张表和自己做关联查询**。它常用于以下场景：

- **层级关系**：员工表里每一行的 `manager_id` 又指向同一张员工表
- **同组对比**：同一班级 / 同一部门 / 同一订单里的不同成员
- **相邻行比较**：找出“比自己大一档”的记录

自连接的写法和普通 JOIN 是一样的，只是要给两份表起 **不同的别名**，避免列名冲突：

```sql
SELECT s1.name, s2.name
FROM student s1
JOIN student s2 ON s1.class_id = s2.class_id AND s1.id < s2.id;
```

这里的 `s1.id < s2.id` 有两个作用：

1. **去掉自己配自己的行**（否则会出现 `s1 = s2`）
2. **避免生成重复的对**（否则 `(a, b)` 和 `(b, a)` 都会出现）

---

**CASE WHEN** 是 SQL 里的“多路分支”写法，可以根据条件给出不同的值：

```sql
CASE
    WHEN <条件1> THEN <结果1>
    WHEN <条件2> THEN <结果2>
    ELSE <默认值>
END
```

CASE WHEN 可以出现在 `SELECT`、`ORDER BY`、`GROUP BY` 等多种位置。在自连接中，常用它来判断 **两行之间** 的大小关系。

## 示例

我们想在同一个班级里，把所有学生两两配对，并判断两人的 **年龄** 谁大：

```sql
SELECT
    s1.name AS name_a,
    s2.name AS name_b,
    CASE
        WHEN s1.age > s2.age THEN 'a'
        WHEN s1.age < s2.age THEN 'b'
        ELSE 'tie'
    END AS older_one
FROM student s1
JOIN student s2
  ON s1.class_id = s2.class_id AND s1.id < s2.id;
```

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

请在 **同一个班级** 内，把所有学生两两配对（每对只出现一次），并比较两人的 **分数**：

- 使用 `student` 的自连接，关联条件：`class_id` 相同且 `s1.id < s2.id`
- 输出列：`name_a`、`name_b`、`score_a`、`score_b`、`winner`
- `winner` 的值：
  - `s1.score > s2.score` 时取 `'a'`
  - `s1.score < s2.score` 时取 `'b'`
  - 分数相等时取 `'tie'`

> 提示：在 SELECT 里用 `CASE WHEN ... THEN ... ELSE ... END` 生成 `winner` 列。
