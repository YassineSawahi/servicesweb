import { Module } from '@nestjs/common';
import { TrafficService } from './traffic.service';
import { TrafficResolver } from './traffic.resolver';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  providers: [TrafficService, TrafficResolver, PrismaService],
})
export class TrafficModule {}
