import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class GenresService {
  constructor(private prisma: PrismaService) {}

    async create(createGenreDto: Prisma.GenreCreateInput) {
        return this.prisma.genre.create({ data: createGenreDto });
          }

            async findAll() {
                return this.prisma.genre.findMany({ include: { books: true } });
                  }

                    async findOne(id: number) {
                        return this.prisma.genre.findUnique({ where: { id }, include: { books: true } });
                          }

                            async update(id: number, updateGenreDto: Prisma.GenreUpdateInput) {
                                return this.prisma.genre.update({ where: { id }, data: updateGenreDto });
                                  }

                                    async remove(id: number) {
                                        return this.prisma.genre.delete({ where: { id } });
                                          }
                                          }
                                          