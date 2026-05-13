import {
  Args,
  Int,
  Mutation,
  Query,
  Resolver,
  ResolveField,
  Parent,
  Float,
} from '@nestjs/graphql';
import { MediaService } from './media.service';
import { Media } from '../prisma/models/media.model';
import { Rating } from '../prisma/models/rating.model';
import { PrismaService } from '../prisma/prisma.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { GqlAuthGuard } from '../auth/gql-auth.guard';
import {
  ForbiddenException,
  NotFoundException,
  UseGuards,
} from '@nestjs/common';
import { CreateMediaInput } from './dto/create-media.input';
import { User } from '../prisma/models/user.model';
import { UpdateMediaInput } from './dto/update-media.input';
import { MediaType } from '@prisma/client';

@Resolver(() => Media)
export class MediaResolver {
  constructor(
    private readonly mediaService: MediaService,
    private readonly prisma: PrismaService,
  ) {}

  @Query(() => [Media])
  async getAllMedia(
    @Args('searchTerm', { nullable: true }) searchTerm?: string,
    @Args('type', { type: () => MediaType, nullable: true }) type?: MediaType,
  ) {
    return this.prisma.media.findMany({
      where: {
        ...(type && { type }),
        ...(searchTerm && {
          OR: [
            { title: { contains: searchTerm, mode: 'insensitive' } },
            { shortDescription: { contains: searchTerm, mode: 'insensitive' } },
          ],
        }),
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  @Query(() => Media, { name: 'media', nullable: true })
  async getMedia(@Args('id', { type: () => Int }) id: number) {
    return this.mediaService.findOne(id);
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => Media)
  async createMedia(
    @Args('data') createData: CreateMediaInput,
    @CurrentUser() user: User,
  ) {
    return this.prisma.media.create({
      data: {
        title: createData.title,
        shortDescription: createData.shortDescription,
        type: createData.type,
        author: {
          connect: { id: user.id },
        },
      },
    });
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => Media)
  async updateMedia(
    @Args('id') id: number,
    @Args('data') updateData: UpdateMediaInput,
    @CurrentUser() user: User,
  ) {
    const media = await this.prisma.media.findUnique({ where: { id } });

    if (!media) throw new NotFoundException('Media not found');

    if (media.authorId !== user.id) {
      throw new ForbiddenException('You can only update your own media');
    }

    return this.prisma.media.update({
      where: { id },
      data: updateData,
    });
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => Media)
  async deleteMedia(@Args('id') id: number, @CurrentUser() user: User) {
    const media = await this.prisma.media.findUnique({ where: { id } });

    if (!media) throw new NotFoundException('Media not found');

    if (media.authorId !== user.id) {
      throw new ForbiddenException('You can only delete your own media');
    }

    return this.prisma.media.delete({ where: { id } });
  }

  @ResolveField(() => [Rating])
  async ratings(@Parent() media: Media) {
    return this.prisma.rating.findMany({ where: { mediaId: media.id } });
  }

  @ResolveField(() => Float)
  async averageRating(@Parent() media: Media) {
    const result = await this.prisma.rating.aggregate({
      where: { mediaId: media.id },
      _avg: {
        value: true,
      },
    });
    return result._avg.value || 0;
  }

  @ResolveField(() => User)
  async author(@Parent() media: Media) {
    return this.prisma.user.findUnique({
      where: { id: media.authorId },
    });
  }
}

