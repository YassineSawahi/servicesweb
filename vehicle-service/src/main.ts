import 'dotenv/config';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = process.env.VEHICLE_SERVICE_PORT || 3001;
  await app.listen(port);
  Logger.log(`🚀 Vehicle Service running on: http://localhost:${port}/graphql`);
}

bootstrap();
