import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVehicleInput } from './dto/create-vehicle.input';
import { AddPositionInput } from './dto/add-position.input';

@Injectable()
export class VehicleService {
  constructor(private readonly prisma: PrismaService) {}

  async createVehicle(input: CreateVehicleInput) {
    return this.prisma.vehicle.create({
      data: {
        registrationPlate: input.registrationPlate,
        model: input.model,
      },
    });
  }

  async getVehicles() {
    return this.prisma.vehicle.findMany({
      include: { positions: true }
    });
  }

  async getVehicle(id: string) {
    return this.prisma.vehicle.findUnique({
      where: { id },
      include: { positions: true }
    });
  }

  async addPosition(input: AddPositionInput) {
    return this.prisma.vehiclePosition.create({
      data: {
        vehicleId: input.vehicleId,
        lat: input.lat,
        lng: input.lng,
      },
    });
  }
}
