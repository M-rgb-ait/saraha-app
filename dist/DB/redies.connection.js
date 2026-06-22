"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisClient = void 0;
exports.redisConnect = redisConnect;
const redis_1 = require("redis");
const common_1 = require("../common");
exports.redisClient = (0, redis_1.createClient)({
    url: common_1.REDIS_URL,
});
async function redisConnect() {
    exports.redisClient
        .connect()
        .then(() => {
        console.log("redis connected successfully");
    })
        .catch((err) => {
        console.log("fail to connect to DB");
    });
}
