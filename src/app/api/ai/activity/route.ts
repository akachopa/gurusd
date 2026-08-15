import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/api/guard";
import { activitySchema } from "@/lib/validation/schemas";
import { activityService } from "@/services/activity-service";

export async function POST(req: Request) {
  const { user, error } = await requireApiUser();
  if (!user) return error!;
  const parsed = activitySchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Data aktivitas belum lengkap." }, { status: 400 });
  const activity = await activityService.createFromAI(user, parsed.data);
  return NextResponse.json(activity);
}
