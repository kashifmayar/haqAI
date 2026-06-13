import { NextRequest, NextResponse } from "next/server";
import { generateComplaint } from "@/lib/ai";
import type { ComplaintRequest } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body: ComplaintRequest = await request.json();

    if (!body.name?.trim() || !body.issue?.trim() || !body.department?.trim()) {
      return NextResponse.json(
        { error: "Name, issue, and department are required" },
        { status: 400 }
      );
    }

    const complaint = await generateComplaint({
      name: body.name.trim(),
      issue: body.issue.trim(),
      department: body.department.trim(),
      language: body.language,
    });

    return NextResponse.json({ complaint });
  } catch (error) {
    console.error("Complaint API error:", error);
    return NextResponse.json(
      { error: "Failed to generate complaint. Please try again." },
      { status: 500 }
    );
  }
}
