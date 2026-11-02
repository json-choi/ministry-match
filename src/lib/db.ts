import { env } from "cloudflare:workers";

export interface ResultEntry {
  id: string;
  name: string;
  ministryId: string;
  createdAt: number;
}

interface ResultRow {
  id: string;
  name: string;
  ministry_id: string;
  created_at: number;
}

// 최신순 (기존 Redis LPUSH + LRANGE 동작과 동일)
export async function listResults(): Promise<ResultEntry[]> {
  const { results } = await env.DB.prepare(
    "SELECT id, name, ministry_id, created_at FROM results ORDER BY created_at DESC, rowid DESC",
  ).all<ResultRow>();
  return results.map((r) => ({
    id: r.id,
    name: r.name,
    ministryId: r.ministry_id,
    createdAt: r.created_at,
  }));
}

export async function addResult(entry: ResultEntry): Promise<void> {
  await env.DB.prepare(
    "INSERT INTO results (id, name, ministry_id, created_at) VALUES (?, ?, ?, ?)",
  )
    .bind(entry.id, entry.name, entry.ministryId, entry.createdAt)
    .run();
}

export async function clearResults(): Promise<void> {
  await env.DB.prepare("DELETE FROM results").run();
}
