import { prisma } from "@/lib/db";
import { aiService } from "@/lib/ai";
import type { SessionUser } from "@/types";
import type { ActivityType, LocationType, ParticipantType } from "@prisma/client";

export class ActivityService {
  async list(user: SessionUser, filters?: { topic?: string; type?: ActivityType }) {
    return prisma.activity.findMany({
      where: {
        deletedAt: null,
        teacherId: user.role === "TEACHER" ? user.id : undefined,
        topic: filters?.topic ? { contains: filters.topic } : undefined,
        type: filters?.type,
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async createFromAI(
    user: SessionUser,
    input: {
      grade: number;
      subject?: string;
      topic: string;
      durationMinutes: number;
      participant: ParticipantType;
      location: LocationType;
      tools: string;
      type: ActivityType;
      isBoredRescue?: boolean;
    },
  ) {
    const generated = await aiService.generateActivity({
      teacherId: user.id,
      schoolId: user.schoolId,
      topic: input.topic,
      durationMinutes: input.durationMinutes,
      grade: input.grade,
      type: input.type,
    });
    return prisma.activity.create({
      data: {
        schoolId: user.schoolId,
        teacherId: user.id,
        title: generated.title,
        description: generated.goal,
        grade: input.grade,
        subject: input.subject,
        topic: input.topic,
        durationMinutes: generated.durationMinutes,
        participant: input.participant,
        location: input.location,
        tools: input.tools,
        type: input.type,
        isBoredRescue: input.isBoredRescue ?? false,
        stepsJson: JSON.stringify({
          steps: generated.steps,
          tips: generated.teacherTips,
          materials: generated.materials,
        }),
      },
    });
  }
}

export const activityService = new ActivityService();
