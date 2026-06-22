"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailjetProvider = void 0;
const node_mailjet_1 = __importDefault(require("node-mailjet"));
class MailjetProvider {
    client;
    fromEmail;
    fromName;
    constructor(config) {
        this.client = new node_mailjet_1.default({
            apiKey: config.apiKey,
            apiSecret: config.secreKey,
        });
        this.fromEmail = config.formEmail;
        this.fromName = config.fromName;
    }
    async send(to, subject, html) {
        await this.client.post("send", { version: "v3.1" }).request({
            Messages: [
                {
                    from: {
                        Email: this.fromEmail,
                        Name: this.fromName,
                    },
                    To: [
                        {
                            Email: to,
                        },
                    ],
                    Subject: subject,
                    HTMLPart: html,
                },
            ],
        });
    }
}
exports.MailjetProvider = MailjetProvider;
