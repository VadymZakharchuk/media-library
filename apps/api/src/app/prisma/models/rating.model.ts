import { Field, Int, Float, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Rating {
  @Field(() => Int)
  id!: number;

  @Field(() => Float)
  value!: number;

  @Field(() => Int)
  userId!: number;

  @Field(() => Int)
  mediaId!: number;

  @Field()
  createdAt!: Date;
}
