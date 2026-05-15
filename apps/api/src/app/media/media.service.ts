import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class MediaService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.media.findMany();
  }

  async findOne(id: string) {
    return this.prisma.media.findUnique({ where: { id } });
  }

  async create(data: Prisma.MediaCreateInput) {
    return this.prisma.media.create({ data });
  }

  async update(id: string, data: Prisma.MediaUpdateInput) {
    return this.prisma.media.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.media.delete({ where: { id } });
  }
}
