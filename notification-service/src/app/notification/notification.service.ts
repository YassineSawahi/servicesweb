import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationGateway } from './gateway/notification.gateway';

@Injectable()
export class NotificationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly gateway: NotificationGateway,
  ) {}

  async sendNotification(userId: string, message: string) {
    const notification = await this.prisma.notification.create({
      data: { userId, message },
    });
    // Emit to the specific user's room via WebSocket
    this.gateway.sendToUser(userId, notification);
    return notification;
  }

  async getUserNotifications(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async markAsRead(id: string) {
    return this.prisma.notification.update({
      where: { id },
      data: { isRead: true },
    });
  }

  broadcastAlert(message: string) {
    this.gateway.broadcastToAll({ id: Date.now().toString(), message, isRead: false, createdAt: new Date().toISOString() });
  }
}
