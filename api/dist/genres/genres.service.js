var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
let GenresService = class GenresService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createGenreDto) {
        return this.prisma.genre.create({ data: createGenreDto });
    }
    async findAll() {
        return this.prisma.genre.findMany({ include: { books: true } });
    }
    async findOne(id) {
        return this.prisma.genre.findUnique({ where: { id }, include: { books: true } });
    }
    async update(id, updateGenreDto) {
        return this.prisma.genre.update({ where: { id }, data: updateGenreDto });
    }
    async remove(id) {
        return this.prisma.genre.delete({ where: { id } });
    }
};
GenresService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [typeof (_a = typeof PrismaService !== "undefined" && PrismaService) === "function" ? _a : Object])
], GenresService);
export { GenresService };
//# sourceMappingURL=genres.service.js.map