import { NextFunction, Request, Response, Router } from "express";
import { isAuthenticate } from "../../middleware";
import { Types } from "mongoose";
import { container } from "tsyringe";
import { ChatService } from "./chat.service";
import { TOKENS } from "../../common/di/token";

const chatService = container.resolve<ChatService>(TOKENS.ChatService);

const router = Router();

router.get(
  "/:userId",
  isAuthenticate,
  async (req: Request, res: Response, next: NextFunction) => {
    const { chat, message } = await chatService.getChat(
      new Types.ObjectId(req.params.user1 as string),
      new Types.ObjectId(req.user.sub),
    );
    return res
      .status(200)
      .json({ message: "Success", data: { chat, message } });
  },
);

export default router;
