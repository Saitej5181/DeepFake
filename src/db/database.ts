import { Database } from "bun:sqlite";

const db = new Database("results.db", { create: true });

db.run(`CREATE TABLE IF NOT EXISTS analyses (
  id TEXT PRIMARY KEY,
  filename TEXT,
  trust_score INTEGER,
  verdict TEXT,
  result_json TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
)`);

export function saveResult(id: string, filename: string, score: number, verdict: string, result: object) {
  db.run(
    `INSERT OR REPLACE INTO analyses (id,filename,trust_score,verdict,result_json) VALUES (?,?,?,?,?)`,
    [id, filename, score, verdict, JSON.stringify(result)]
  );
}

export function getResult(id: string) {
  const row = db.query("SELECT * FROM analyses WHERE id=?").get(id) as any;
  if (!row) return null;
  return { ...row, result: JSON.parse(row.result_json) };
}

export default db;
