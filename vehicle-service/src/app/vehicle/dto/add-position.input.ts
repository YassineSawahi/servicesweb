import { InputType, Field, Float } from '@nestjs/graphql';

@InputType()
export class AddPositionInput {
  @Field()
  vehicleId!: string;

  @Field(() => Float)
  lat!: number;

  @Field(() => Float)
  lng!: number;
}
