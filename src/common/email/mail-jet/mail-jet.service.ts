import Mailjet from "node-mailjet";
import { IMailProvider } from "../email.interface";

interface MailjetConfig {
  apiKey: string;
  secreKey: string;
  formEmail: string;
  fromName: string;
}
export class MailjetProvider implements IMailProvider {
  private client: Mailjet;
  private fromEmail: string;
  private fromName: string;
  constructor(config: MailjetConfig) {
    this.client = new Mailjet({
      apiKey: config.apiKey,
      apiSecret: config.secreKey,
    });
    this.fromEmail = config.formEmail;
    this.fromName = config.fromName;
  }
  async send(to: string, subject: string, html: string): Promise<void> {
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
