import md from "./README.md?raw";
import sql from "./createTable.sql?raw";

export default {
  key: "level31",
  title: "查询进阶 - CTE / WITH 子句",
  initSQL: sql,
  content: md,
  defaultSQL: "select * from student",
  answer:
    "WITH class_avg AS (\n" +
    "    SELECT class_id, AVG(score) AS avg_score\n" +
    "    FROM student\n" +
    "    GROUP BY class_id\n" +
    ")\n" +
    "SELECT s.name, s.class_id, s.score, ca.avg_score\n" +
    "FROM student s\n" +
    "JOIN class_avg ca ON s.class_id = ca.class_id\n" +
    "WHERE s.score > ca.avg_score;",
  hint: "用 WITH 子句先算出每个班的平均分，再和 student 关联筛选",
  type: "main",
} as LevelType;
