import { InputType, Field, Int } from '@nestjs/graphql';
import { MediaType } from '@prisma/client';
import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

@InputType()
export class CreateMediaInput {
  @Field()
  @IsNotEmpty()
  @IsString()
  name!: string;

  @Field()
  @IsNotEmpty()
  @IsString()
  shortDescription!: string;

  @Field(() => MediaType)
  @IsNotEmpty()
  type!: MediaType;

  @Field()
  @IsNotEmpty()
  @IsString()
  url!: string;

  @Field(() => Int)
  @IsNumber()
  size!: number;
}
