import { MailjetProvider } from "./mail-jet.service";

export const mailjetProvider = new MailjetProvider({
  apiKey: "12345",
  secreKey: "54321",
  formEmail: "mohamed@g.com",
  fromName: "mohamed",
});
