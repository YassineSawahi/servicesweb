import { Field, ObjectType, ID, Float, registerEnumType } from '@nestjs/graphql';
import { CongestionLevel } from '@prisma/client';

registerEnumType(CongestionLevel, {
  name: 'CongestionLevel',
});

@ObjectType()
export class TrafficZone {
  @Field(() => ID)
  id!: string;

  @Field()
  name!: string;

  @Field(() => Float)
  density!: number;

  @Field(() => CongestionLevel)
  congestionLevel!: CongestionLevel;
}
