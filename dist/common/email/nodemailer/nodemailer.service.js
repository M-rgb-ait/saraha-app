"use strict";

const { injectable } = require("tsyringe");

var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, "__esModule", { value: true });
exports.NodemailerProvider = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
@injectable()
class NodemailerProvider {
  transporter;
  constructor() {
    this.transporter = nodemailer_1.default.createTransport({
      service: "gmail",
      host: "smtp.gmail.com",
      post: 587,
      auth: {
        user: config_1.SEND_MAIL_USER,
        pass: config_1.SEND_MAIL_PASS,
      },
    });
  }
  send(to, subject, html) {
    return Promise.resolve(undefined);
  }
}
exports.NodemailerProvider = NodemailerProvider;
