"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signupSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const common_1 = require("../../common");
exports.signupSchema = zod_1.default
    .object({
    userName: common_1.generalFields.userName,
    email: common_1.generalFields.email,
    // .pattern(/^\w{1,100}@(gmail|yahoo|icloud){1}(.com|.edu|.eg|.net|.su){1,3}$/)
    password: common_1.generalFields.password,
    gender: common_1.generalFields.gender,
    phoneNumber: common_1.generalFields.phoneNumber,
})
    .strict();
