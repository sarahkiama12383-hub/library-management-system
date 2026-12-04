import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateReviewDto } from './dto/create-review.dto';
import { ReviewsService } from './reviews.service';

@Controller('books/:bookId/reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

    @Get()
      findByBook(@Param('bookId') bookId: string) {
          return this.reviewsService.findByBook(bookId);
            }

              @Post()
                @UseGuards(JwtAuthGuard)
                  create(
                      @Param('bookId') bookId: string,
                          @Req() req: any,
                              @Body() dto: CreateReviewDto,
                                ) {
                                    const userId = req.user?.sub || req.user?.id || req.user?.userId;
                                        return this.reviewsService.create(bookId, userId, dto);
                                          }
                                          }
                                          