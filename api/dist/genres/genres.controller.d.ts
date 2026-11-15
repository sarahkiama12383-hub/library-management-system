import { GenresService } from './genres.service';
import { Prisma } from '@prisma/client';
export declare class GenresController {
    private readonly genresService;
    constructor(genresService: GenresService);
    create(createGenreDto: Prisma.GenreCreateInput): any;
    findAll(): any;
    findOne(id: number): any;
    update(id: number, updateGenreDto: Prisma.GenreUpdateInput): any;
    remove(id: number): any;
}
