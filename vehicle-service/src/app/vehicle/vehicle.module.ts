import { Module } from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import { VehicleResolver } from './vehicle.resolver';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  providers: [VehicleService, VehicleResolver, PrismaService],
})
export class VehicleModule {}
