import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateVehicleInput {
  @Field()
  registrationPlate!: string;

  @Field({ nullable: true })
  model?: string;
}
