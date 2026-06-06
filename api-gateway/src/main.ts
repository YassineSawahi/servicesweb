import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: '*' });
  const port = process.env.API_GATEWAY_PORT || 4000;
  await app.listen(port);
  Logger.log(`🚀 API Gateway running on: http://localhost:${port}/graphql`);
}

bootstrap();
