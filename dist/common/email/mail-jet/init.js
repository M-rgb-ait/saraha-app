"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mailjetProvider = void 0;
const mail_jet_service_1 = require("./mail-jet.service");
exports.mailjetProvider = new mail_jet_service_1.MailjetProvider({
    apiKey: "12345",
    secreKey: "54321",
    formEmail: "mohamed@g.com",
    fromName: "mohamed",
});
