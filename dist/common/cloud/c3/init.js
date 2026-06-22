"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.s3CloudProvider = void 0;
const config_1 = require("../../config");
const c3_service_1 = require("./c3.service");
exports.s3CloudProvider = new c3_service_1.S3CloudProvider({
    region: config_1.S3_REGION,
    credentials: {
        accessKeyId: config_1.S3_ACCESS_HEY_ID,
        secretAccessKey: config_1.S3_SECRET_ACCESS_KEY,
    },
});
