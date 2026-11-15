import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
export declare class GenresService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createGenreDto: Prisma.GenreCreateInput): Promise<any>;
    findAll(): Promise<any>;
    findOne(id: number): Promise<any>;
    update(id: number, updateGenreDto: Prisma.GenreUpdateInput): Promise<any>;
    remove(id: number): Promise<any>;
}
