import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

    private toMinutes(timeStr: string): number {
        const [hours, minutes] = timeStr.split(':').map(Number);
            return hours * 60 + minutes;
              }

                async create(userId: string, dto: CreateBookingDto) {
                    if (this.toMinutes(dto.endTime) <= this.toMinutes(dto.startTime)) {
                          throw new BadRequestException('endTime must be after startTime');
                              }

                                  const existingBookings = await this.prisma.booking.findMany({
                                        where: {
                                                spaceId: dto.spaceId,
                                                        date: dto.date,
                                                                status: BookingStatus.CONFIRMED,
                                                                      },
                                                                          });

                                                                              const newStart = this.toMinutes(dto.startTime);
                                                                                  const newEnd = this.toMinutes(dto.endTime);

                                                                                      const hasOverlap = existingBookings.some((booking) => {
                                                                                            const existingStart = this.toMinutes(booking.startTime);
                                                                                                  const existingEnd = this.toMinutes(booking.endTime);
                                                                                                        return newStart < existingEnd && newEnd > existingStart;
                                                                                                            });

                                                                                                                const conflictingRecord = hasOverlap
                                                                                                                      ? await this.prisma.booking.findFirst({
                                                                                                                                where: {
                                                                                                                                            spaceId: dto.spaceId,
                                                                                                                                                        date: dto.date,
                                                                                                                                                                    status: BookingStatus.CONFIRMED,
                                                                                                                                                                              },
                                                                                                                                                                                      })
                                                                                                                                                                                            : null;

                                                                                                                                                                                                if (conflictingRecord) {
                                                                                                                                                                                                      throw new ConflictException('Space is already booked for an overlapping time slot.');
                                                                                                                                                                                                          }

                                                                                                                                                                                                              return this.prisma.booking.create({
                                                                                                                                                                                                                    data: {
                                                                                                                                                                                                                            userId,
                                                                                                                                                                                                                                    spaceId: dto.spaceId,
                                                                                                                                                                                                                                            date: dto.date,
                                                                                                                                                                                                                                                    startTime: dto.startTime,
                                                                                                                                                                                                                                                            endTime: dto.endTime,
                                                                                                                                                                                                                                                                    status: BookingStatus.CONFIRMED,
                                                                                                                                                                                                                                                                          },
                                                                                                                                                                                                                                                                                include: {
                                                                                                                                                                                                                                                                                        space: true,
                                                                                                                                                                                                                                                                                                user: { select: { id: true, email: true, name: true, role: true } },
                                                                                                                                                                                                                                                                                                      },
                                                                                                                                                                                                                                                                                                          });
                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                              async findAll() {
                                                                                                                                                                                                                                                                                                                  return this.prisma.booking.findMany({
                                                                                                                                                                                                                                                                                                                        orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
                                                                                                                                                                                                                                                                                                                              include: {
                                                                                                                                                                                                                                                                                                                                      space: true,
                                                                                                                                                                                                                                                                                                                                              user: { select: { id: true, email: true, name: true, role: true } },
                                                                                                                                                                                                                                                                                                                                                    },
                                                                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                                                                                                                                          