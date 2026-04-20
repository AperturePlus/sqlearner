import md from "./README.md?raw";
import sql from "./createTable.sql?raw";

export default {
  key: "level33",
  title: "查询进阶 - 自连接 + CASE WHEN",
  initSQL: sql,
  content: md,
  defaultSQL: "select * from student",
  answer:
    "SELECT\n" +
    "    s1.name AS name_a,\n" +
    "    s2.name AS name_b,\n" +
    "    s1.score AS score_a,\n" +
    "    s2.score AS score_b,\n" +
    "    CASE\n" +
    "        WHEN s1.score > s2.score THEN 'a'\n" +
    "        WHEN s1.score < s2.score THEN 'b'\n" +
    "        ELSE 'tie'\n" +
    "    END AS winner\n" +
    "FROM student s1\n" +
    "JOIN student s2 ON s1.class_id = s2.class_id AND s1.id < s2.id;",
  hint: "关联条件 s1.class_id = s2.class_id AND s1.id < s2.id 可以保证每对同班同学只出现一次",
  type: "main",
} as LevelType;
