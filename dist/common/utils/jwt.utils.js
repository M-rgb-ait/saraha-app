"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateAccessToken = generateAccessToken;
exports.generateRerfreshToken = generateRerfreshToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config");
function generateAccessToken(payload) {
    return jsonwebtoken_1.default.sign(payload, config_1.ACCESS_TOKEN_SECRET, { expiresIn: "1d" });
}
function generateRerfreshToken(payload) {
    return jsonwebtoken_1.default.sign(payload, config_1.ACCESS_TOKEN_SECRET, { expiresIn: "1d" });
}
