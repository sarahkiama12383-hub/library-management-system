import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  afterEach(async () => {
    await app.close();
  });
});
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { BookingsService } from './../src/bookings/bookings.service';

describe('Library API (e2e)', () => {
  let app: INestApplication;

    const mockBookingsService = {
        create: jest.fn().mockResolvedValue({ id: 'booking-1', status: 'CONFIRMED' }),
            findAll: jest.fn().mockResolvedValue([]),
              };

                beforeEach(async () => {
                    const moduleFixture: TestingModule = await Test.createTestingModule({
                          imports: [AppModule],
                              })
                                    .overrideProvider(BookingsService)
                                          .useValue(mockBookingsService)
                                                .compile();

                                                    app = moduleFixture.createNestApplication();
                                                        app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
                                                            await app.init();
                                                              });

                                                                afterEach(async () => {
                                                                    await app.close();
                                                                      });

                                                                        it('blocks unauthenticated requests to /bookings', () => {
                                                                            return request(app.getHttpServer()).get('/bookings').expect(401);
                                                                              });

                                                                                it('returns 404 for an unknown book id', () => {
                                                                                    return request(app.getHttpServer()).get('/books/non-existent-id').expect(404);
                                                                                      });
                                                                                      });
                                                                                      