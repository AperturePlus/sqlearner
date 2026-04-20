# 夜半告警分析

## 背景故事

运维小哥凌晨被告警短信吵醒——服务器在 **凌晨两点** 这个点出了一连串问题。他翻开日志，看到 `server_logs` 表里混着各种级别的日志：`INFO` / `WARN` / `ERROR`。

光看单条日志容易被迷惑，因为一个偶发的 `ERROR` 很正常；**但如果最近 3 条里有 2 条甚至 3 条都是 ERROR，那就是真的出事了**。

他希望能写一条 SQL，按服务逐条扫过去，顺便在旁边标出 “当前这条以及再往前两条，一共出现了几条 ERROR”。这种 “滑动窗口统计” 正是 **开窗函数 + 窗口帧** 最经典的用法。

## 数据表

表名：`server_logs`

| 字段 | 类型 | 说明 |
| ---- | ---- | ---- |
| id | integer | 主键 |
| ts | varchar | 时间，格式 `YYYY-MM-DD HH:MM:SS` |
| service | varchar | 服务名，例如 `auth` / `order` |
| log_level | varchar | 日志级别：`INFO` / `WARN` / `ERROR` |
| message | text | 日志内容 |

## 题目

请按服务逐条统计 **近 3 条日志（含当前）里的 ERROR 数**：

- 输出列：`ts`、`service`、`log_level`、`error_count_3`
- 计算方式：按 `service` 分区，按 `ts` 升序；窗口帧为 **前 2 行 + 当前行**，即 `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`
- 当窗口范围里出现 `log_level = 'ERROR'` 时计数 +1
- 结果按 `service ASC, ts ASC` 返回

> 提示：可以用 `SUM(CASE WHEN log_level = 'ERROR' THEN 1 ELSE 0 END) OVER (PARTITION BY service ORDER BY ts ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)`。
