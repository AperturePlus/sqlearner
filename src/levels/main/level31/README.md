# 查询进阶 - CTE / WITH 子句

## 教程

随着 SQL 查询越来越复杂，我们常常需要在一条查询里 **多次引用** 一段中间结果。如果每次都写一遍子查询，会导致 SQL 很长、也不好读。这时就可以使用 **CTE（Common Table Expression，公共表表达式）**，也就是我们常说的 `WITH` 子句。

CTE 就像是给一段查询起了一个 **临时的名字**，后面的查询可以像查普通表一样去引用它。

CTE 的基本语法：

```sql
WITH <cte 名称> AS (
    <子查询>
)
SELECT ... FROM <cte 名称>;
```

一条 SQL 里可以定义多个 CTE，用逗号隔开：

```sql
WITH a AS (
    SELECT ...
),
b AS (
    SELECT ...
)
SELECT ... FROM a JOIN b ON ...;
```

使用 CTE 的好处：

1. **更易读**：复杂查询可以拆成多段，每段有名字
2. **可复用**：同一个中间结果在主查询里可以被多次引用
3. **便于调试**：可以单独跑 CTE 的子查询来检查结果

## 示例

假设有一张 `student` 表，我们想找出 **年龄大于全校平均年龄** 的学生。

使用 CTE 的写法：

```sql
WITH avg_age_cte AS (
    SELECT AVG(age) AS avg_age FROM student
)
SELECT s.name, s.age, a.avg_age
FROM student s, avg_age_cte a
WHERE s.age > a.avg_age;
```

这里 `avg_age_cte` 是一个只有一行一列的临时结果，存放全校平均年龄；主查询把它和 `student` 表关联，就可以直接拿来和每个学生的 `age` 比较。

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

请使用 **CTE（WITH 子句）** 先求出 **每个班级的平均分**，然后查出 **分数严格高于所在班级平均分** 的学生，输出以下列：

- `name`：学生姓名
- `class_id`：班级 id
- `score`：学生分数
- `avg_score`：该学生所在班级的平均分

> 提示：先写一个 CTE `class_avg(class_id, avg_score)`，再和 `student` 按 `class_id` 关联。
