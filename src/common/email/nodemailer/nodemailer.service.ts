import nodemailer, { Transporter } from "nodemailer";
import { IMailProvider } from "../email.interface";

interface NodeMailerConfig {
  service: string;
  host: string;
  post: number;
  auth: {
    user: string;
    pass: string;
  };
}
export class NodemailerProvider implements IMailProvider {
  private transporter: Transporter;
  constructor(config: NodeMailerConfig) {
    this.transporter = nodemailer.createTransport({
      service: config.service,
      host: config.host,
      port: config.post,
      auth: {
        user: config.auth.user,
        pass: config.auth.pass,
      },
    });
  }
  send(to: string, subject: string, html: string): Promise<void> {
    return Promise.resolve(undefined);
  }
}
