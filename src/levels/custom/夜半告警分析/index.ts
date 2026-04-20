import md from "./README.md?raw";
import sql from "./createTable.sql?raw";

export default {
  key: "nightAlerts",
  title: "夜半告警分析",
  initSQL: sql,
  content: md,
  defaultSQL: "select * from server_logs",
  answer:
    "SELECT\n" +
    "    ts,\n" +
    "    service,\n" +
    "    log_level,\n" +
    "    SUM(CASE WHEN log_level = 'ERROR' THEN 1 ELSE 0 END) OVER (\n" +
    "        PARTITION BY service\n" +
    "        ORDER BY ts\n" +
    "        ROWS BETWEEN 2 PRECEDING AND CURRENT ROW\n" +
    "    ) AS error_count_3\n" +
    "FROM server_logs\n" +
    "ORDER BY service ASC, ts ASC;",
  hint: "滑动窗口用 ROWS BETWEEN 2 PRECEDING AND CURRENT ROW；用 SUM(CASE WHEN ... THEN 1 ELSE 0 END) 统计符合条件的行数",
  keepRowOrder: true,
  type: "custom",
  difficulty: 3,
} as LevelType;
