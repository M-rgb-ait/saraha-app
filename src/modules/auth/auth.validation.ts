import z from "zod";
import { generalFields } from "../../common";

export const signupSchema = z
  .object({
    userName: generalFields.userName,
    email: generalFields.email,
    // .pattern(/^\w{1,100}@(gmail|yahoo|icloud){1}(.com|.edu|.eg|.net|.su){1,3}$/)
    password: generalFields.password,
    gender: generalFields.gender,
    phoneNumber: generalFields.phoneNumber,
  })
  .strict();
