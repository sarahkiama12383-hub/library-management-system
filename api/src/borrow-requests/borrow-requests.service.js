var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator';
const DEFAULT_DAILY_FINE_RATE = 1.5;
let BorrowRequestsService = (() => {
    let _classDecorators = [Injectable()];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var BorrowRequestsService = class {
        static { _classThis = this; }
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
            BorrowRequestsService = _classThis = _classDescriptor.value;
            if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
            __runInitializers(_classThis, _classExtraInitializers);
        }
        prisma;
        constructor(prisma) {
            this.prisma = prisma;
        }
        async create(userId, dto) {
            const targetBookIds = dto.bookIds && dto.bookIds.length > 0
                ? dto.bookIds
                : dto.bookId
                    ? [dto.bookId]
                    : [];
            if (targetBookIds.length === 0) {
                throw new BadRequestException('Provide bookId or a non-empty bookIds array.');
            }
            const defaultDueDate = dto.dueDate ? new Date(dto.dueDate) : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
            const created = [];
            for (const bookId of targetBookIds) {
                const book = await this.prisma.book.findUnique({ where: { id: bookId } });
                if (!book) {
                    throw new NotFoundException(`Book not found: ${bookId}`);
                }
                const request = await this.prisma.borrowRequest.create({
                    data: {
                        userId,
                        bookId,
                        status: BorrowStatus.PENDING,
                        dueDate: defaultDueDate,
                    },
                    include: {
                        book: true,
                        user: { select: { id: true, email: true, name: true, role: true } },
                    },
                });
                created.push(request);
            }
            return created.length === 1 ? created[0] : created;
        }
        async findAll() {
            return this.prisma.borrowRequest.findMany({
                orderBy: { createdAt: 'desc' },
                include: {
                    book: true,
                    user: { select: { id: true, email: true, name: true, role: true } },
                },
            });
        }
        async updateStatus(id, dto) {
            const existing = await this.prisma.borrowRequest.findUnique({ where: { id } });
            if (!existing) {
                throw new NotFoundException(`Borrow request ${id} not found`);
            }
            let returnedAt = existing.returnedAt;
            let fineAmount = existing.fineAmount;
            if (dto.status === BorrowStatus.RETURNED) {
                returnedAt = dto.returnedAt ? new Date(dto.returnedAt) : new Date();
                const rate = dto.ratePerDay ?? DEFAULT_DAILY_FINE_RATE;
                fineAmount = existing.dueDate
                    ? calculateFine(existing.dueDate, returnedAt, rate)
                    : 0;
            }
            return this.prisma.borrowRequest.update({
                where: { id },
                data: {
                    status: dto.status,
                    returnedAt,
                    fineAmount,
                },
                include: {
                    book: true,
                    user: { select: { id: true, email: true, name: true, role: true } },
                },
            });
        }
    };
    return BorrowRequestsService = _classThis;
})();
export { BorrowRequestsService };
