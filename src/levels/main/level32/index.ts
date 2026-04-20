import md from "./README.md?raw";
import sql from "./createTable.sql?raw";

export default {
  key: "level32",
  title: "查询进阶 - 开窗函数 - 窗口帧 (ROWS BETWEEN)",
  initSQL: sql,
  content: md,
  defaultSQL: "select * from student",
  answer:
    "SELECT\n" +
    "    name,\n" +
    "    score,\n" +
    "    AVG(score) OVER (\n" +
    "        ORDER BY score DESC, id ASC\n" +
    "        ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING\n" +
    "    ) AS moving_avg\n" +
    "FROM student\n" +
    "ORDER BY score DESC, id ASC;",
  hint: "使用 ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING 定义窗口帧；注意 ORDER BY 加 id 作为稳定排序",
  keepRowOrder: true,
  type: "main",
} as LevelType;
