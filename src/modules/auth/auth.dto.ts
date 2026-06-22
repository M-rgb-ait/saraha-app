// import { SYS_GENDER } from "../../common";

import z from "zod";
import { signupSchema } from "./auth.validation";

// export interface SignupDTO {
//   email: string;
//   password: string;
//   userName: string;
//   phoneNumber?: string;
//   gender: SYS_GENDER;
// }
export type SignupDTO = z.infer<typeof signupSchema>;
export interface LoginDTO {
  email: string;
  password: string;
  FCM?: string;
}
export interface SrndOtpDTO {
  email: string;
}
export interface VerifyAccountDTO {
  email: string;
  otp: string;
}
export interface ResetPasswordDTO {
  email: string;
  otp: string;
  newPassword: string;
}
