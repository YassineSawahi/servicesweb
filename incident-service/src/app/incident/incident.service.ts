import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIncidentInput } from './dto/create-incident.input';
import { IncidentStatus } from '@prisma/client';

@Injectable()
export class IncidentService {
  constructor(private readonly prisma: PrismaService) {}

  async createIncident(input: CreateIncidentInput) {
    return this.prisma.incident.create({
      data: {
        type: input.type,
        description: input.description,
        lat: input.lat,
        lng: input.lng,
      },
    });
  }

  async getIncidents() {
    return this.prisma.incident.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async getIncident(id: string) {
    return this.prisma.incident.findUnique({ where: { id } });
  }

  async updateStatus(id: string, status: IncidentStatus) {
    return this.prisma.incident.update({
      where: { id },
      data: { status },
    });
  }
}
