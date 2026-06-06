import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { IncidentService } from './incident.service';
import { Incident } from './models/incident.model';
import { CreateIncidentInput } from './dto/create-incident.input';
import { IncidentStatus } from '@prisma/client';

@Resolver(() => Incident)
export class IncidentResolver {
  constructor(private readonly incidentService: IncidentService) {}

  @Query(() => [Incident])
  async incidents() {
    return this.incidentService.getIncidents();
  }

  @Query(() => Incident, { nullable: true })
  async incident(@Args('id') id: string) {
    return this.incidentService.getIncident(id);
  }

  @Mutation(() => Incident)
  async createIncident(@Args('input') input: CreateIncidentInput) {
    return this.incidentService.createIncident(input);
  }

  @Mutation(() => Incident)
  async updateIncidentStatus(
    @Args('id') id: string,
    @Args('status', { type: () => String }) status: IncidentStatus,
  ) {
    return this.incidentService.updateStatus(id, status);
  }
}
