import { NextFunction, Request, Response, Router } from "express";
import { multerUplasdFile } from "../../common";
import { Types } from "mongoose";
import { isAuthenticate } from "../../middleware";
import { container } from "tsyringe";
import { UserService } from "./user.service";
import { TOKENS } from "../../common/di/token";

const userService = container.resolve<UserService>(TOKENS.UserService);
const router = Router();

router.post(
  "/profile-pic",
  multerUplasdFile().single("profile-pic"),
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await userService.uploadProfilePic(
      req.file as Express.Multer.File,
      new Types.ObjectId("69e3e2bb04c0cc6a22359bc2"),
    );
    return res.status(200).json({ message: "Success", data });
  },
);
router.get(
  "/",
  isAuthenticate,
  async (req: Request, res: Response, next: NextFunction) => {
    const { user, friends } = await userService.profile(
      new Types.ObjectId(req.user.sub),
    );
    return res
      .status(200)
      .json({ message: "Success", data: { user, friends } });
  },
);

export default router;
