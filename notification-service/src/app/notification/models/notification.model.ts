import { Field, ObjectType, ID } from '@nestjs/graphql';

@ObjectType()
export class Notification {
  @Field(() => ID)
  id!: string;

  @Field()
  userId!: string;

  @Field()
  message!: string;

  @Field()
  isRead!: boolean;

  @Field()
  createdAt!: Date;
}
