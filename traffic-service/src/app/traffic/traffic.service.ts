import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateZoneInput } from './dto/create-zone.input';
import { CongestionLevel } from '@prisma/client';

@Injectable()
export class TrafficService {
  constructor(private readonly prisma: PrismaService) {}

  async createZone(input: CreateZoneInput) {
    return this.prisma.trafficZone.create({
      data: {
        name: input.name,
      },
    });
  }

  async getZones() {
    return this.prisma.trafficZone.findMany();
  }

  async updateDensity(id: string, density: number) {
    let congestionLevel = CongestionLevel.FAIBLE;
    if (density > 0.8) {
      congestionLevel = CongestionLevel.ELEVE;
    } else if (density > 0.5) {
      congestionLevel = CongestionLevel.MOYEN;
    }

    return this.prisma.trafficZone.update({
      where: { id },
      data: {
        density,
        congestionLevel,
      },
    });
  }
}
