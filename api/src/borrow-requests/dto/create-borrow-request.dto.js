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
import { BorrowStatus } from '@prisma/client';
import { IsArray, IsEnum, IsISO8601, IsNumber, IsOptional, IsString, Min } from 'class-validator';
let CreateBorrowRequestDto = (() => {
    let _bookId_decorators;
    let _bookId_initializers = [];
    let _bookId_extraInitializers = [];
    let _bookIds_decorators;
    let _bookIds_initializers = [];
    let _bookIds_extraInitializers = [];
    let _dueDate_decorators;
    let _dueDate_initializers = [];
    let _dueDate_extraInitializers = [];
    return class CreateBorrowRequestDto {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _bookId_decorators = [IsOptional(), IsString()];
            _bookIds_decorators = [IsOptional(), IsArray(), IsString({ each: true })];
            _dueDate_decorators = [IsOptional(), IsISO8601()];
            __esDecorate(null, null, _bookId_decorators, { kind: "field", name: "bookId", static: false, private: false, access: { has: obj => "bookId" in obj, get: obj => obj.bookId, set: (obj, value) => { obj.bookId = value; } }, metadata: _metadata }, _bookId_initializers, _bookId_extraInitializers);
            __esDecorate(null, null, _bookIds_decorators, { kind: "field", name: "bookIds", static: false, private: false, access: { has: obj => "bookIds" in obj, get: obj => obj.bookIds, set: (obj, value) => { obj.bookIds = value; } }, metadata: _metadata }, _bookIds_initializers, _bookIds_extraInitializers);
            __esDecorate(null, null, _dueDate_decorators, { kind: "field", name: "dueDate", static: false, private: false, access: { has: obj => "dueDate" in obj, get: obj => obj.dueDate, set: (obj, value) => { obj.dueDate = value; } }, metadata: _metadata }, _dueDate_initializers, _dueDate_extraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        bookId = __runInitializers(this, _bookId_initializers, void 0);
        bookIds = (__runInitializers(this, _bookId_extraInitializers), __runInitializers(this, _bookIds_initializers, void 0));
        dueDate = (__runInitializers(this, _bookIds_extraInitializers), __runInitializers(this, _dueDate_initializers, void 0));
        constructor() {
            __runInitializers(this, _dueDate_extraInitializers);
        }
    };
})();
export { CreateBorrowRequestDto };
let UpdateBorrowRequestStatusDto = (() => {
    let _status_decorators;
    let _status_initializers = [];
    let _status_extraInitializers = [];
    let _returnedAt_decorators;
    let _returnedAt_initializers = [];
    let _returnedAt_extraInitializers = [];
    let _ratePerDay_decorators;
    let _ratePerDay_initializers = [];
    let _ratePerDay_extraInitializers = [];
    return class UpdateBorrowRequestStatusDto {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _status_decorators = [IsEnum(BorrowStatus)];
            _returnedAt_decorators = [IsOptional(), IsISO8601()];
            _ratePerDay_decorators = [IsOptional(), IsNumber(), Min(0)];
            __esDecorate(null, null, _status_decorators, { kind: "field", name: "status", static: false, private: false, access: { has: obj => "status" in obj, get: obj => obj.status, set: (obj, value) => { obj.status = value; } }, metadata: _metadata }, _status_initializers, _status_extraInitializers);
            __esDecorate(null, null, _returnedAt_decorators, { kind: "field", name: "returnedAt", static: false, private: false, access: { has: obj => "returnedAt" in obj, get: obj => obj.returnedAt, set: (obj, value) => { obj.returnedAt = value; } }, metadata: _metadata }, _returnedAt_initializers, _returnedAt_extraInitializers);
            __esDecorate(null, null, _ratePerDay_decorators, { kind: "field", name: "ratePerDay", static: false, private: false, access: { has: obj => "ratePerDay" in obj, get: obj => obj.ratePerDay, set: (obj, value) => { obj.ratePerDay = value; } }, metadata: _metadata }, _ratePerDay_initializers, _ratePerDay_extraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        status = __runInitializers(this, _status_initializers, void 0);
        returnedAt = (__runInitializers(this, _status_extraInitializers), __runInitializers(this, _returnedAt_initializers, void 0));
        ratePerDay = (__runInitializers(this, _returnedAt_extraInitializers), __runInitializers(this, _ratePerDay_initializers, void 0));
        constructor() {
            __runInitializers(this, _ratePerDay_extraInitializers);
        }
    };
})();
export { UpdateBorrowRequestStatusDto };
