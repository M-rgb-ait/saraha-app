"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setIntoCache = setIntoCache;
exports.getFromCache = getFromCache;
exports.deleteFromCache = deleteFromCache;
const redies_connection_1 = require("./redies.connection");
async function setIntoCache(key, value, expire) {
    redies_connection_1.redisClient.set(key, value, { EX: expire });
}
async function getFromCache(key) {
    return redies_connection_1.redisClient.get(key);
}
async function deleteFromCache(key) {
    return redies_connection_1.redisClient.del(key);
}
