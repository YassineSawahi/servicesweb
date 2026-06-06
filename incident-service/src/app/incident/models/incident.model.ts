import { Field, ObjectType, ID, Float, registerEnumType } from '@nestjs/graphql';
import { IncidentType, IncidentStatus } from '@prisma/client';

registerEnumType(IncidentType, { name: 'IncidentType' });
registerEnumType(IncidentStatus, { name: 'IncidentStatus' });

@ObjectType()
export class Incident {
  @Field(() => ID)
  id!: string;

  @Field(() => IncidentType)
  type!: IncidentType;

  @Field(() => IncidentStatus)
  status!: IncidentStatus;

  @Field({ nullable: true })
  description?: string;

  @Field(() => Float)
  lat!: number;

  @Field(() => Float)
  lng!: number;

  @Field()
  createdAt!: Date;

  @Field()
  updatedAt!: Date;
}
