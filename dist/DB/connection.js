"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = connectDB;
const mongoose_1 = __importDefault(require("mongoose"));
const common_1 = require("../common");
function connectDB() {
    mongoose_1.default
        .connect(common_1.DB_URL)
        .then(() => console.log("DB connected successfuly"))
        .catch((err) => console.log("fail  to connect to DB"));
}
