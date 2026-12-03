import { BorrowStatus } from '@prisma/client';
import { IsArray, IsEnum, IsISO8601, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsOptional()
    @IsString()
      bookId?: string;

        @IsOptional()
          @IsArray()
            @IsString({ each: true })
              bookIds?: string[];

                @IsOptional()
                  @IsISO8601()
                    dueDate?: string;
                    }

                    export class UpdateBorrowRequestStatusDto {
                      @IsEnum(BorrowStatus)
                        status: BorrowStatus;

                          @IsOptional()
                            @IsISO8601()
                              returnedAt?: string;

                                @IsOptional()
                                  @IsNumber()
                                    @Min(0)
                                      ratePerDay?: number;
                                      }
                                      