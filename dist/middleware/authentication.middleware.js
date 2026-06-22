"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAuthGQL = void 0;
const jsonwebtoken_1 = require("jsonwebtoken");
const common_1 = require("../common");
const isAuthGQL = (context) => {
    const authorization = context.headers.authorization;
    const token = authorization?.split(" ")[1];
    if (!token)
        throw new common_1.BadRequestExcption("token is requerd");
    context.payload = (0, jsonwebtoken_1.verify)(token, "ghjgdkfjhgkdfhgkjnbvbvnvvhuiefu");
    return;
};
exports.isAuthGQL = isAuthGQL;
