"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidGQL = exports.isValid = void 0;
const common_1 = require("../common");
const isValid = (schema) => {
    return async (req, res, next) => {
        const result = await schema.safeParseAsync(req.body);
        if (result.success == false) {
            const errMessage = result.error.issues.map((issue) => ({
                path: issue.path[0],
                message: issue.message,
            }));
            throw new common_1.BadRequestExcption("validation error", errMessage);
        }
        next();
    };
};
exports.isValid = isValid;
const isValidGQL = async (schema, args) => {
    const result = await schema.safeParseAsync(args);
    if (!result.success) {
        const errMessage = result.error.issues.map((issue) => ({
            path: issue.path[0],
            message: issue.message,
        }));
        throw new common_1.BadRequestExcption("validation error", errMessage);
    }
    return;
};
exports.isValidGQL = isValidGQL;
