import { Field, ObjectType, ID } from '@nestjs/graphql';
import { VehiclePosition } from './vehicle-position.model';

@ObjectType()
export class Vehicle {
  @Field(() => ID)
  id!: string;

  @Field()
  registrationPlate!: string;

  @Field({ nullable: true })
  model?: string;

  @Field(() => [VehiclePosition], { nullable: 'itemsAndList' })
  positions?: VehiclePosition[];
}
