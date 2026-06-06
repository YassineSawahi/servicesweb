import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { NotificationService } from './notification.service';
import { Notification } from './models/notification.model';

@Resolver(() => Notification)
export class NotificationResolver {
  constructor(private readonly notificationService: NotificationService) {}

  @Query(() => [Notification])
  async userNotifications(@Args('userId') userId: string) {
    return this.notificationService.getUserNotifications(userId);
  }

  @Mutation(() => Notification)
  async sendNotification(
    @Args('userId') userId: string,
    @Args('message') message: string,
  ) {
    return this.notificationService.sendNotification(userId, message);
  }

  @Mutation(() => Boolean)
  async broadcastAlert(@Args('message') message: string) {
    this.notificationService.broadcastAlert(message);
    return true;
  }

  @Mutation(() => Notification)
  async markNotificationAsRead(@Args('id') id: string) {
    return this.notificationService.markAsRead(id);
  }
}
