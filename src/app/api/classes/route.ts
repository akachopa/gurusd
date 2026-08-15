import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { classService } from "@/services/class-service";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const classes = await classService.list(user);
  return NextResponse.json(classes);
}
