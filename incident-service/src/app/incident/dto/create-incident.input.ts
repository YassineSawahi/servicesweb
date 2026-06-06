import { InputType, Field, Float } from '@nestjs/graphql';
import { IncidentType } from '@prisma/client';

@InputType()
export class CreateIncidentInput {
  @Field(() => String)
  type!: IncidentType;

  @Field({ nullable: true })
  description?: string;

  @Field(() => Float)
  lat!: number;

  @Field(() => Float)
  lng!: number;
}
