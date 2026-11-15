import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
      private prisma: PrismaService,
          private jwtService: JwtService,
            ) {}

              async register(data: { email: string; password: string; name?: string; role?: any }) {
                  const existing = await this.prisma.user.findUnique({ where: { email: data.email } });
                      if (existing) {
                            throw new ConflictException('Email already registered');
                                }
                                    const hashedPassword = await bcrypt.hash(data.password, 10);
                                        const user = await this.prisma.user.create({
                                              data: {
                                                      email: data.email,
                                                              password: hashedPassword,
                                                                      name: data.name || 'User',
                                                                              role: data.role || 'MEMBER',
                                                                                    },
                                                                                        });
                                                                                            const { password, ...result } = user;
                                                                                                return result;
                                                                                                  }

                                                                                                    async login(data: { email: string; password: string }) {
                                                                                                        const user = await this.prisma.user.findUnique({ where: { email: data.email } });
                                                                                                            if (!user || !(await bcrypt.compare(data.password, user.password))) {
                                                                                                                  throw new UnauthorizedException('Invalid credentials');
                                                                                                                      }
                                                                                                                          const payload = { sub: user.id, email: user.email, role: user.role };
                                                                                                                              return {
                                                                                                                                    access_token: this.jwtService.sign(payload),
                                                                                                                                        };
                                                                                                                                          }
                                                                                                                                          }
                                                                                                                                          