// Verification script for new levels
// Usage: node scripts/verify-levels.mjs
// Runs each level's initSQL + answer via sql.js and prints results for manual inspection.

import initSqlJs from "sql.js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const LEVELS = [
  { label: "main/level31 - CTE", dir: "src/levels/main/level31" },
  { label: "main/level32 - window frame ROWS BETWEEN", dir: "src/levels/main/level32" },
  { label: "main/level33 - self join + CASE WHEN", dir: "src/levels/main/level33" },
  { label: "custom - 小店打烊清算", dir: "src/levels/custom/小店打烊清算" },
  { label: "custom - 打工人上下级", dir: "src/levels/custom/打工人上下级" },
  { label: "custom - 夜半告警分析", dir: "src/levels/custom/夜半告警分析" },
];

const readAnswer = (dir) => {
  const idxPath = path.join(ROOT, dir, "index.ts");
  const content = fs.readFileSync(idxPath, "utf8");
  // Extract the answer string — literal contents between the `answer:` field and the next `,\n`
  // Levels may use template literals or concatenated "..." + "..."
  // Find the answer: block heuristically
  const marker = "answer:";
  const idx = content.indexOf(marker);
  if (idx < 0) throw new Error("no answer field in " + idxPath);
  // Walk forward to find the closing comma at balanced parentheses / quotes
  let i = idx + marker.length;
  // Skip whitespace
  while (i < content.length && /\s/.test(content[i])) i++;
  let parts = [];
  let current = "";
  let inString = false;
  let stringChar = "";
  let escaping = false;
  for (; i < content.length; i++) {
    const ch = content[i];
    if (inString) {
      if (escaping) {
        // standard escapes
        if (ch === "n") current += "\n";
        else if (ch === "t") current += "\t";
        else if (ch === "r") current += "\r";
        else current += ch;
        escaping = false;
      } else if (ch === "\\") {
        escaping = true;
      } else if (ch === stringChar) {
        inString = false;
        parts.push(current);
        current = "";
      } else {
        current += ch;
      }
    } else {
      if (ch === "\"" || ch === "'" || ch === "`") {
        inString = true;
        stringChar = ch;
      } else if (ch === "+" || /\s/.test(ch)) {
        continue;
      } else if (ch === ",") {
        break;
      } else {
        throw new Error("unexpected char '" + ch + "' at offset " + i + " in " + idxPath);
      }
    }
  }
  return parts.join("");
};

const readInit = (dir) => fs.readFileSync(path.join(ROOT, dir, "createTable.sql"), "utf8");

const main = async () => {
  const wasmBinary = fs.readFileSync(
    path.join(ROOT, "node_modules/sql.js/dist/sql-wasm.wasm")
  );
  const SQL = await initSqlJs({ wasmBinary });

  for (const level of LEVELS) {
    console.log("\n================ " + level.label + " ================");
    let initSql, answerSql;
    try {
      initSql = readInit(level.dir);
      answerSql = readAnswer(level.dir);
    } catch (err) {
      console.log("[SKIP] " + err.message);
      continue;
    }
    const db = new SQL.Database();
    try {
      db.run(initSql);
    } catch (err) {
      console.log("[INIT ERROR] " + err.message);
      db.close();
      continue;
    }
    let results;
    try {
      results = db.exec(answerSql);
    } catch (err) {
      console.log("[ANSWER ERROR] " + err.message);
      db.close();
      continue;
    }
    if (!results || results.length === 0) {
      console.log("[NO RESULT SET]");
    } else {
      for (const r of results) {
        console.log("columns: " + JSON.stringify(r.columns));
        console.log("rows (" + r.values.length + "):");
        for (const row of r.values) {
          console.log("  " + JSON.stringify(row));
        }
      }
    }
    db.close();
  }
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
