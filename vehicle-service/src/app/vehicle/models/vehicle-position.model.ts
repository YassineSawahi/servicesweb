import { Field, ObjectType, ID, Float } from '@nestjs/graphql';

@ObjectType()
export class VehiclePosition {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  vehicleId!: string;

  @Field(() => Float)
  lat!: number;

  @Field(() => Float)
  lng!: number;

  @Field()
  timestamp!: Date;
}
