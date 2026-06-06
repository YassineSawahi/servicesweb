import { Resolver, Query, Mutation, Args, Float } from '@nestjs/graphql';
import { TrafficService } from './traffic.service';
import { TrafficZone } from './models/traffic-zone.model';
import { CreateZoneInput } from './dto/create-zone.input';

@Resolver(() => TrafficZone)
export class TrafficResolver {
  constructor(private readonly trafficService: TrafficService) {}

  @Query(() => [TrafficZone])
  async zones() {
    return this.trafficService.getZones();
  }

  @Mutation(() => TrafficZone)
  async createZone(@Args('input') input: CreateZoneInput) {
    return this.trafficService.createZone(input);
  }

  @Mutation(() => TrafficZone)
  async updateDensity(
    @Args('id') id: string,
    @Args('density', { type: () => Float }) density: number
  ) {
    return this.trafficService.updateDensity(id, density);
  }
}
