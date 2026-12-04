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
import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
let BookingsService = (() => {
    let _classDecorators = [Injectable()];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var BookingsService = class {
        static { _classThis = this; }
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
            BookingsService = _classThis = _classDescriptor.value;
            if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
            __runInitializers(_classThis, _classExtraInitializers);
        }
        prisma;
        constructor(prisma) {
            this.prisma = prisma;
        }
        toMinutes(timeStr) {
            const [hours, minutes] = timeStr.split(':').map(Number);
            return hours * 60 + minutes;
        }
        async create(userId, dto) {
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
    };
    return BookingsService = _classThis;
})();
export { BookingsService };
