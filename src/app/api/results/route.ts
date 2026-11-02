import { NextResponse } from "next/server";
import { addResult, clearResults, listResults, type ResultEntry } from "@/lib/db";

// GET - 전체 결과 조회
export async function GET() {
  const results = await listResults();
  return NextResponse.json(results);
}

// POST - 결과 저장
export async function POST(req: Request) {
  const body = (await req.json()) as Partial<Pick<ResultEntry, "name" | "ministryId">>;
  const { name, ministryId } = body;

  if (!name || !ministryId) {
    return NextResponse.json({ error: "name, ministryId 필수" }, { status: 400 });
  }

  const entry: ResultEntry = {
    id: crypto.randomUUID(),
    name,
    ministryId,
    createdAt: Date.now(),
  };

  await addResult(entry);

  return NextResponse.json(entry, { status: 201 });
}

// DELETE - 전체 결과 초기화
export async function DELETE() {
  await clearResults();
  return NextResponse.json({ ok: true });
}
