import z from "zod";
import { SYS_GENDER } from "../enums";

export const generalFields = {
  userName: z.string({ message: "username is required" }).min(2).max(20),
  email: z.email({ message: "email is required" }),
  // .pattern(/^\w{1,100}@(gmail|yahoo|icloud){1}(.com|.edu|.eg|.net|.su){1,3}$/)
  password: z
    .string()
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/,
    ),
  gender: z.enum(SYS_GENDER, { message: "must be a valid gender" }).optional(),
  phoneNumber: z.string().regex(/^(00201|01|\+201)[0125]{1}[0-9]{8}$/),
};
