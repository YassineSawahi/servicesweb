import { Module } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { NotificationResolver } from './notification.resolver';
import { NotificationGateway } from './gateway/notification.gateway';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  providers: [NotificationService, NotificationResolver, NotificationGateway, PrismaService],
})
export class NotificationModule {}
