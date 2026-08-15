import { prisma } from "@/lib/db";

export class AnalyticsService {
  async track(event: string, userId?: string | null, schoolId?: string | null, meta?: unknown) {
    await prisma.usageLog.create({
      data: {
        event,
        userId: userId ?? undefined,
        schoolId: schoolId ?? undefined,
        metaJson: meta ? JSON.stringify(meta) : undefined,
      },
    });
  }
}

export const analyticsService = new AnalyticsService();
