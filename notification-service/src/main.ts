import 'dotenv/config';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: '*' });
  const port = process.env.NOTIFICATION_SERVICE_PORT || 3004;
  await app.listen(port);
  Logger.log(`🚀 Notification Service running on: http://localhost:${port}/graphql`);
  Logger.log(`🔌 WebSocket available at: ws://localhost:${port}/notifications`);
}

bootstrap();
