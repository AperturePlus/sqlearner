import md from "./README.md?raw";
import sql from "./createTable.sql?raw";

export default {
  key: "hrHierarchy",
  title: "打工人上下级",
  initSQL: sql,
  content: md,
  defaultSQL: "select * from employees",
  answer:
    "SELECT\n" +
    "    e.name AS name,\n" +
    "    COALESCE(m.name, '-') AS manager_name,\n" +
    "    CASE\n" +
    "        WHEN e.salary >= 20000 THEN '高'\n" +
    "        WHEN e.salary >= 10000 THEN '中'\n" +
    "        ELSE '低'\n" +
    "    END AS salary_level\n" +
    "FROM employees e\n" +
    "LEFT JOIN employees m ON e.manager_id = m.id;",
  hint: "自连接 employees 自己，CEO 用 LEFT JOIN + COALESCE 处理为 '-'",
  type: "custom",
  difficulty: 2,
} as LevelType;
