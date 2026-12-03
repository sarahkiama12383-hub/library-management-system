import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Controller('bookings')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

    @Post()
      create(@Req() req: any, @Body() dto: CreateBookingDto) {
          const userId = req.user?.sub || req.user?.id || req.user?.userId;
              return this.bookingsService.create(userId, dto);
                }

                  @Get()
                    @Roles(Role.LIBRARIAN)
                      findAll() {
                          return this.bookingsService.findAll();
                            }
                            }
                            