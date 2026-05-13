import { InputType, Field } from '@nestjs/graphql';
import { MediaType } from '@prisma/client';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class CreateMediaInput {
  @Field()
  @IsNotEmpty()
  @IsString()
  title!: string;

  @Field()
  @IsNotEmpty()
  @IsString()
  shortDescription!: string;

  @Field(() => MediaType)
  @IsNotEmpty()
  type!: MediaType;
}
