"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.S3CloudProvider = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const config_1 = require("../../config");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
const lib_storage_1 = require("@aws-sdk/lib-storage");
class S3CloudProvider {
    client;
    constructor(config) {
        this.client = new client_s3_1.S3Client({
            region: config.region,
            credentials: config.credentials,
        });
    }
    async deleteFile(key) {
        let commant = new client_s3_1.DeleteObjectCommand({
            Key: key,
            Bucket: config_1.S3_BUCKET_NAME,
        });
        await this.client.send(commant);
    }
    async getFile(key) {
        let commant = new client_s3_1.GetObjectCommand({
            Key: key,
            Bucket: config_1.S3_BUCKET_NAME,
        });
        const { Body } = await this.client.send(commant);
        return Body;
    }
    async uploedFilev1(file, path) {
        let command = new client_s3_1.PutObjectCommand({
            Bucket: config_1.S3_BUCKET_NAME,
            Key: `socail-app-c45-g3/${path}/${Date.now}_${file.originalname}`,
            ACL: "private",
            ContentType: file.mimetype,
        });
        await this.client.send(command);
        return command.input.Key;
    }
    async uploedFilev2(file, path) {
        let command = new client_s3_1.PutObjectCommand({
            Bucket: config_1.S3_BUCKET_NAME,
            Key: `socail-app-c45-g3/${path}/${Date.now}_${file.originalname}`,
            ACL: "private",
            ContentType: file.mimetype,
        });
        return await (0, s3_request_presigner_1.getSignedUrl)(this.client, command, {
            expiresIn: 5 * 60,
        });
    }
    async uploedFile(file, path) {
        let upload = new lib_storage_1.Upload({
            client: this.client,
            params: {
                Bucket: config_1.S3_BUCKET_NAME,
                Key: `socail-app-c45-g3/${path}/${Date.now}_${file.originalname}`,
                ACL: "private",
                ContentType: file.mimetype,
                Body: file.buffer,
            },
        });
        const { Key } = await upload.done();
        return Key;
    }
}
exports.S3CloudProvider = S3CloudProvider;
