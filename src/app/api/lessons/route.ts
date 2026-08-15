import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { lessonService } from "@/services/lesson-service";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const lessons = await lessonService.list(user);
  return NextResponse.json(lessons);
}

export async function POST() {
  return NextResponse.json({
    message: "Gunakan /teaching-planner atau POST /api/ai/lesson untuk membuat materi.",
  });
}
