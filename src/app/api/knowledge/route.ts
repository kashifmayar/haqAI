import { NextRequest, NextResponse } from "next/server";
import {
  getAllRecords,
  getRecordsByCategory,
  searchRecords,
  getAllCategories,
  getRecordById,
} from "@/lib/rag";
import type { Category } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const category = searchParams.get("category") as Category | null;
  const query = searchParams.get("q") || "";
  const action = searchParams.get("action");

  if (action === "categories") {
    return NextResponse.json({ categories: getAllCategories() });
  }

  if (id) {
    const record = getRecordById(id);
    if (!record) {
      return NextResponse.json({ error: "Record not found" }, { status: 404 });
    }
    return NextResponse.json({ record });
  }

  if (category && !query) {
    return NextResponse.json({ records: getRecordsByCategory(category) });
  }

  if (query) {
    return NextResponse.json({
      records: searchRecords(query, category || undefined),
    });
  }

  return NextResponse.json({ records: getAllRecords() });
}
