import { Field, Int, ObjectType, registerEnumType } from '@nestjs/graphql';
import { MediaType } from '@prisma/client';

registerEnumType(MediaType, { name: 'MediaType' });

@ObjectType()
export class Media {
  @Field()
  id!: string;

  @Field()
  name!: string;

  @Field()
  shortDescription!: string;

  @Field(() => MediaType)
  type!: MediaType;

  @Field(() => Int)
  size!: number;

  @Field()
  url!: string;

  @Field({ nullable: true })
  thumbnail?: string;

  @Field()
  favorite!: boolean;

  @Field(() => [String])
  tags!: string[];

  @Field()
  folder!: string;

  @Field()
  authorId!: string;

  @Field()
  createdAt!: Date;

  @Field()
  updatedAt!: Date;
}
