import md from "./README.md?raw";
import sql from "./createTable.sql?raw";

export default {
  key: "shopClosing",
  title: "小店打烊清算",
  initSQL: sql,
  content: md,
  defaultSQL: "select * from orders",
  answer:
    "SELECT\n" +
    "    status,\n" +
    "    COUNT(*) AS order_count,\n" +
    "    SUM(amount) AS total_amount\n" +
    "FROM orders\n" +
    "GROUP BY status\n" +
    "ORDER BY order_count DESC, status ASC;",
  hint: "GROUP BY + COUNT + SUM，别忘了加 ORDER BY 让结果顺序稳定",
  keepRowOrder: true,
  type: "custom",
  difficulty: 1,
} as LevelType;
