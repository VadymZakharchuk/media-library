import { Args, Float, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { RatingsService } from './ratings.service';
import { Rating } from '../prisma/models/rating.model';
import { GqlAuthGuard } from '../auth/gql-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { User } from '../prisma/models/user.model';

@Resolver(() => Rating)
export class RatingsResolver {
  constructor(private readonly ratingsService: RatingsService) {}

  @Query(() => Rating, { name: 'rating', nullable: true })
  async getRating(@Args('id', { type: () => Int }) id: number) {
    return this.ratingsService.findOne(id);
  }

  @Mutation(() => Rating)
  @UseGuards(GqlAuthGuard)
  async upsertRating(
    @CurrentUser() user: User,
    @Args('mediaId', { type: () => Int }) mediaId: number,
    @Args('value', { type: () => Float }) value: number,
  ) {
    return this.ratingsService.upsert(user.id, mediaId, value);
  }
}
