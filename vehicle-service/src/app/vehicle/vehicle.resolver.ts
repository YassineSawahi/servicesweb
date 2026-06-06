import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { VehicleService } from './vehicle.service';
import { Vehicle } from './models/vehicle.model';
import { VehiclePosition } from './models/vehicle-position.model';
import { CreateVehicleInput } from './dto/create-vehicle.input';
import { AddPositionInput } from './dto/add-position.input';

@Resolver(() => Vehicle)
export class VehicleResolver {
  constructor(private readonly vehicleService: VehicleService) {}

  @Query(() => [Vehicle])
  async vehicles() {
    return this.vehicleService.getVehicles();
  }

  @Query(() => Vehicle, { nullable: true })
  async vehicle(@Args('id') id: string) {
    return this.vehicleService.getVehicle(id);
  }

  @Mutation(() => Vehicle)
  async createVehicle(@Args('input') input: CreateVehicleInput) {
    return this.vehicleService.createVehicle(input);
  }

  @Mutation(() => VehiclePosition)
  async addPosition(@Args('input') input: AddPositionInput) {
    return this.vehicleService.addPosition(input);
  }
}
