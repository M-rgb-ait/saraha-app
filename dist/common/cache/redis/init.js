"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisCaheProvider = void 0;
const config_1 = require("../../config");
const redis_service_1 = require("./redis.service");
exports.redisCaheProvider = new redis_service_1.RedisCahesProvider({
    url: config_1.REDIS_URL,
});
