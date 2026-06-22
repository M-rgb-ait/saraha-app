import nodemailer from "nodemailer";
import { SEND_MAIL_PASS, SEND_MAIL_USER } from "../config";
import { MailOptions } from "nodemailer/lib/json-transport";
export const sendEail = ({ to, subject, html }: MailOptions) => {
  const transporter = nodemailer.createTransport({
    service: "gamil",
    host: "smtp.gmail.com",
    port: 587, //465
    auth: { user: SEND_MAIL_USER, pass: SEND_MAIL_PASS },
  });
  transporter.sendMail({
    from: '"soical-app"<atta88548@gmail.com>',
    to,
    subject,
    html,
  });
};
