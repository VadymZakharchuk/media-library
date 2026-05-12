import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RatingsService {
  constructor(private prisma: PrismaService) {}

  async findOne(id: number) {
    return this.prisma.rating.findUnique({ where: { id } });
  }

  async upsert(userId: number, mediaId: number, value: number) {
    return this.prisma.rating.upsert({
      where: { userId_mediaId: { userId, mediaId } },
      update: { value },
      create: { userId, mediaId, value },
    });
  }

  async remove(id: number) {
    return this.prisma.rating.delete({ where: { id } });
  }
}
