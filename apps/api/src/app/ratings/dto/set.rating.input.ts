import { Field, InputType, Int } from '@nestjs/graphql';
import { Max, Min } from 'class-validator';

@InputType()
export class SetRatingInput {
  @Field(() => Int)
  mediaId!: number;

  @Field(() => Int)
  @Min(1)
  @Max(10)
  value!: number;
}
