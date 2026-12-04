import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

    async findByBook(bookId: string) {
        const book = await this.prisma.book.findUnique({ where: { id: bookId } });
            if (!book) {
                  throw new NotFoundException(`Book ${bookId} not found`);
                      }

                          const reviews = await this.prisma.review.findMany({
                                where: { bookId },
                                      orderBy: { createdAt: 'desc' },
                                            include: {
                                                    user: { select: { id: true, name: true } },
                                                          },
                                                              });

                                                                  const count = reviews.length;
                                                                      const averageRating =
                                                                            count > 0
                                                                                    ? Number((reviews.reduce((sum, r) => sum + r.rating, 0) / count).toFixed(1))
                                                                                            : null;

                                                                                                return {
                                                                                                      bookId,
                                                                                                            averageRating,
                                                                                                                  count,
                                                                                                                        reviews,
                                                                                                                            };
                                                                                                                              }

                                                                                                                                async create(bookId: string, userId: string, dto: CreateReviewDto) {
                                                                                                                                    const book = await this.prisma.book.findUnique({ where: { id: bookId } });
                                                                                                                                        if (!book) {
                                                                                                                                              throw new NotFoundException(`Book ${bookId} not found`);
                                                                                                                                                  }

                                                                                                                                                      return this.prisma.review.create({
                                                                                                                                                            data: {
                                                                                                                                                                    bookId,
                                                                                                                                                                            userId,
                                                                                                                                                                                    rating: dto.rating,
                                                                                                                                                                                            comment: dto.comment?.trim() || null,
                                                                                                                                                                                                  },
                                                                                                                                                                                                        include: {
                                                                                                                                                                                                                user: { select: { id: true, name: true } },
                                                                                                                                                                                                                      },
                                                                                                                                                                                                                          });
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                            