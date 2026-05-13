import { Field, Int, ObjectType, registerEnumType } from '@nestjs/graphql';
import { MediaType } from '@prisma/client';

registerEnumType(MediaType, { name: 'MediaType' });

@ObjectType()
export class Media {
  @Field(() => Int)
  id!: number;

  @Field()
  title!: string;

  @Field()
  shortDescription!: string;

  @Field(() => MediaType)
  type!: MediaType;

  authorId!: number;

  @Field()
  createdAt!: Date;

  @Field()
  updatedAt!: Date;
}
