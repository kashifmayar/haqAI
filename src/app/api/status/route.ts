import { NextResponse } from "next/server";
import { getAIMode } from "@/lib/ai";
import { getAllRecords } from "@/lib/rag";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    mode: getAIMode(),
    knowledgeBaseRecords: getAllRecords().length,
    version: "1.0.0",
  });
}
