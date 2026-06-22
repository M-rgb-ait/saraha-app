import { Router } from "express";
import type { NextFunction, Request, Response } from "express";

import { isValid } from "../../middleware";
import { signupSchema } from "./auth.validation";
import { container } from "tsyringe";
import { AuthService } from "./auth.service";
import { TOKENS } from "../../common/di/token";

const authService = container.resolve<AuthService>(TOKENS.AuthService);

const router = Router();
//sugnup
router.post(
  "/signup",
  isValid(signupSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    //call service
    await authService.signup(req.body);
    //send response
    return res.status(201).json({
      message: "User created successfully",
      success: true,
      // data: { createdUser },
    });
  },
);
router.post(
  "/verify-account",
  async (req: Request, res: Response, next: NextFunction) => {
    await authService.VerifyAccount(req.body);
    return res
      .status(200)
      .json({ message: "user verified successfully", success: true });
  },
);
router.post(
  "/send-otp",
  async (req: Request, res: Response, next: NextFunction) => {
    await authService.sendOtpDTO(req.body);
    return res
      .status(200)
      .json({ message: "resend otp successfully", success: true });
  },
);
router.post(
  "/reset-password",
  async (req: Request, res: Response, next: NextFunction) => {
    await authService.resetPassword(req.body);
    return res
      .status(200)
      .json({ message: "resend password successfully", success: true });
  },
);

router.post(
  "/login",
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await authService.login(req.body);
    return res
      .status(200)
      .json({ message: "login is successfully", success: true, data });
  },
);

export default router;
