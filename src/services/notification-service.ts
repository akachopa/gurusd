import { prisma } from "@/lib/db";

export class NotificationService {
  async inApp(userId: string, title: string, body: string) {
    return prisma.notification.create({
      data: { userId, title, body, channel: "IN_APP" },
    });
  }

  async list(userId: string) {
    return prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });
  }

  async markRead(id: string, userId: string) {
    return prisma.notification.updateMany({
      where: { id, userId },
      data: { readAt: new Date() },
    });
  }
}

export const notificationService = new NotificationService();
