import {
  Args,
  Int,
  Mutation,
  Query,
  Resolver,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { MediaType } from '@prisma/client';
import { MediaService } from './media.service';
import { Media } from '../prisma/models/media.model';
import { Rating } from '../prisma/models/rating.model';
import { PrismaService } from '../prisma/prisma.service';

@Resolver(() => Media)
export class MediaResolver {
  constructor(
    private readonly mediaService: MediaService,
    private readonly prisma: PrismaService,
  ) {}

  @Query(() => [Media], { name: 'allMedia' })
  async getAllMedia() {
    return this.mediaService.findAll();
  }

  @Query(() => Media, { name: 'media', nullable: true })
  async getMedia(@Args('id', { type: () => Int }) id: number) {
    return this.mediaService.findOne(id);
  }

  @Mutation(() => Media)
  async createMedia(
    @Args('title') title: string,
    @Args('shortDescription') shortDescription: string,
    @Args('type', { type: () => MediaType }) type: MediaType,
  ) {
    return this.mediaService.create({ title, shortDescription, type });
  }

  @ResolveField(() => [Rating])
  async ratings(@Parent() media: Media) {
    return this.prisma.rating.findMany({ where: { mediaId: media.id } });
  }
}
