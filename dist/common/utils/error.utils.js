"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BadRequestExcption = exports.ConflictExcption = exports.UnAuthrizedExcption = exports.NotFoundExcption = void 0;
class NotFoundExcption extends Error {
    constructor(message) {
        super(message, { cause: 404 });
    }
}
exports.NotFoundExcption = NotFoundExcption;
class UnAuthrizedExcption extends Error {
    constructor(message) {
        super(message, { cause: 401 });
    }
}
exports.UnAuthrizedExcption = UnAuthrizedExcption;
class ConflictExcption extends Error {
    constructor(message) {
        super(message, { cause: 409 });
    }
}
exports.ConflictExcption = ConflictExcption;
class BadRequestExcption extends Error {
    details;
    constructor(message, details) {
        super(message, { cause: 404 });
        this.details = details;
    }
}
exports.BadRequestExcption = BadRequestExcption;
