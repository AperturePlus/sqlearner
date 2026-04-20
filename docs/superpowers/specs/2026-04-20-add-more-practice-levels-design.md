# 新增 6 道 SQL 练习题（2026-04-20）

## 背景

Lite-SQLearner 现有 30 关主线 + 24 关自定义题。用户希望再补一批练习题，覆盖尚未出现过的语法点和场景，并严格保证每道题答案的正确性。

## 目标

新增 **6** 道关卡：

- 3 关主线，扩展 `level31 / level32 / level33`
- 3 关自定义主题关卡
- 难度 2 简单 + 2 中等 + 2 困难
- 每道题的 `answer` 都必须在项目使用的 `sql.js` 运行时上执行通过

## 非目标

- 不改动现有关卡
- 不修改判题逻辑 (`src/core/result.ts`)
- 不引入新语法特性（保持 SQLite 兼容语法）

## 关卡设计总览

| # | Key | 位置 | 标题 | 难度 | 考点 | 数据表 |
|---|-----|------|------|------|------|--------|
| 1 | `level31` | `main/level31` | 查询进阶 - CTE / WITH 子句 | 1 | 单个 CTE 命名中间结果 | `student`, `class` |
| 2 | `level32` | `main/level32` | 查询进阶 - 开窗函数 - 窗口帧 ROWS BETWEEN | 2 | `AVG() OVER (... ROWS BETWEEN N PRECEDING AND M FOLLOWING)` 滚动平均 | `student` |
| 3 | `level33` | `main/level33` | 查询进阶 - 自连接 + CASE WHEN | 3 | `student s1 JOIN student s2 ON s1.class_id = s2.class_id AND s1.id < s2.id`，CASE 判断分数关系 | `student` |
| 4 | `shopClosing` | `custom/小店打烊清算` | 小店打烊清算 | 1 | `GROUP BY status` + 聚合 | `orders` |
| 5 | `hrHierarchy` | `custom/打工人上下级` | 打工人上下级 | 2 | 自连接员工表取上级姓名；`CASE` 按薪资分档 | `employees` |
| 6 | `nightAlerts` | `custom/夜半告警分析` | 夜半告警分析 | 3 | 日志表 + `COUNT(*) OVER (... ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)` 滑动窗口 | `server_logs` |

## 每关详细设计

### level31 - CTE / WITH 子句（简单）

**表**：沿用 `student` + `class`（即 level21 的建表语句）。

**题目**：统计每个班级的平均分，然后用 CTE 找出**高于所在班级平均分**的学生，输出 `name, class_id, score, avg_score`。

**标准答案**：

```sql
WITH class_avg AS (
    SELECT class_id, AVG(score) AS avg_score
    FROM student
    GROUP BY class_id
)
SELECT s.name, s.class_id, s.score, ca.avg_score
FROM student s
JOIN class_avg ca ON s.class_id = ca.class_id
WHERE s.score > ca.avg_score;
```

**判题**：默认判题会归一化行序，无需 `keepRowOrder`。

### level32 - 窗口帧 ROWS BETWEEN（中等）

**表**：沿用 `student`。

**题目**：按 `score DESC` 排序，输出每个学生的 `name, score, moving_avg`。`moving_avg` = 当前行 + 前后各 1 行（窗口帧 `ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING`）的平均分数。

**标准答案**：

```sql
SELECT
    name,
    score,
    AVG(score) OVER (
        ORDER BY score DESC
        ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING
    ) AS moving_avg
FROM student;
```

**判题**：行序由 `score DESC` 决定，需要 `keepRowOrder: true`。

### level33 - 自连接 + CASE WHEN（困难）

**表**：沿用 `student`。

**题目**：为每个学生找出**同班且 id 更大**的所有同学，组成 `(学生, 同学)` 对；再用 `CASE WHEN` 判断这两人谁分数高：

- 输出列：`name_a, name_b, score_a, score_b, winner`
- `winner` 为 `a` / `b` / `tie`

**标准答案**：

```sql
SELECT
    s1.name AS name_a,
    s2.name AS name_b,
    s1.score AS score_a,
    s2.score AS score_b,
    CASE
        WHEN s1.score > s2.score THEN 'a'
        WHEN s1.score < s2.score THEN 'b'
        ELSE 'tie'
    END AS winner
FROM student s1
JOIN student s2 ON s1.class_id = s2.class_id AND s1.id < s2.id;
```

### custom - 小店打烊清算（简单）

**表**：`orders`

```sql
CREATE TABLE orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_no VARCHAR(32) NOT NULL,
    status VARCHAR(16) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    created_at VARCHAR(20) NOT NULL
);
```

样本数据覆盖 `paid`, `refunded`, `cancelled`, `pending` 4 种状态。

**题目**：统计各 `status` 的订单数和总金额，按订单数降序输出。

**标准答案**：

```sql
SELECT
    status,
    COUNT(*) AS order_count,
    SUM(amount) AS total_amount
FROM orders
GROUP BY status
ORDER BY order_count DESC;
```

**判题**：`keepRowOrder: true`。

### custom - 打工人上下级（中等）

**表**：`employees`

```sql
CREATE TABLE employees (
    id INTEGER PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    manager_id INTEGER,  -- self-ref
    salary DECIMAL(10,2)
);
```

CEO 的 `manager_id` 为 `NULL`。

**题目**：输出每个员工的姓名、上级姓名（CEO 显示 `'-'`），以及薪资分档：
- `>= 20000` → `'高'`
- `10000..19999.99` → `'中'`
- `< 10000` → `'低'`

**标准答案**：

```sql
SELECT
    e.name AS name,
    COALESCE(m.name, '-') AS manager_name,
    CASE
        WHEN e.salary >= 20000 THEN '高'
        WHEN e.salary >= 10000 THEN '中'
        ELSE '低'
    END AS salary_level
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;
```

### custom - 夜半告警分析（困难）

**表**：`server_logs`

```sql
CREATE TABLE server_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts VARCHAR(20) NOT NULL,   -- 'YYYY-MM-DD HH:MM:SS'
    service VARCHAR(32) NOT NULL,
    level VARCHAR(8) NOT NULL, -- INFO / WARN / ERROR
    message TEXT
);
```

数据集中某个服务的连续三条内会出现 2-3 次 `ERROR`。

**题目**：对每条日志，计算该服务**近 3 条（含当前）**日志里 `ERROR` 级别的数量（`error_count_3`），按 `service, ts` 升序输出 `ts, service, level, error_count_3`。

**标准答案**：

```sql
SELECT
    ts,
    service,
    level,
    SUM(CASE WHEN level = 'ERROR' THEN 1 ELSE 0 END) OVER (
        PARTITION BY service
        ORDER BY ts
        ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
    ) AS error_count_3
FROM server_logs
ORDER BY service, ts;
```

**判题**：`keepRowOrder: true`。

## 答案正确性验证流程

1. **写验证脚本** `scripts/verify-levels.mjs`（一次性脚本，可在验证后删除）：
   - 加载 `sql.js` WASM
   - 对每个新关卡，建一张内存库，跑 `initSQL`
   - 运行 `answer` SQL，打印列 + 行
2. **手工核对**输出是否与上述设计中的预期一致
3. 修改关卡文件前先跑一遍脚本；文件写好后再跑一次，确保文件内的 SQL 可用

## 文件改动清单

- 新建：
  - `src/levels/main/level31/{index.ts,createTable.sql,README.md}`
  - `src/levels/main/level32/{index.ts,createTable.sql,README.md}`
  - `src/levels/main/level33/{index.ts,createTable.sql,README.md}`
  - `src/levels/custom/小店打烊清算/{index.ts,createTable.sql,README.md}`
  - `src/levels/custom/打工人上下级/{index.ts,createTable.sql,README.md}`
  - `src/levels/custom/夜半告警分析/{index.ts,createTable.sql,README.md}`
  - `scripts/verify-levels.mjs`（验证脚本，验证完毕后视情况保留）
- 修改：
  - `src/levels/mainLevels.ts`：追加 level31/32/33 的 import + 入列表
  - `src/levels/customLevels.ts`：追加 3 个自定义关卡

## 风险与注意事项

1. **SQLite 限定**：`sql.js` 基于 SQLite；CASE 语法、窗口函数、CTE 都受支持（SQLite 3.25+ 窗口；3.8+ CTE；项目自带 wasm 已足够）。
2. **列名大小写**：判题归一化为小写后比较，但列别名也会被 `toLowerCase`，因此答案的别名与题目描述只要字母相同即可。
3. **ROUND / 浮点**：`AVG` 输出浮点；窗口帧那道不做 ROUND，保持 sql.js 原样以规避精度差异；如果需要，可加 `ROUND(... , 2)` 并同步更新题面。
4. **中文列别名**：主线题目沿用英文别名，避免中文 collation 引入判题问题。
5. **`keepRowOrder`**：所有“按 XXX 排序”类题目都要设；其余不设（让判题归一化行序）。

## 下一步

- 进入 writing-plans 阶段，拆分为实际可执行的步骤（建文件 → 验证 → 注册）。
