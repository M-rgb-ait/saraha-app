import { NextFunction, Request, Response, Router } from "express";
import { RequestService } from "./request.service";
import { Types } from "mongoose";
import { container } from "tsyringe";
import { TOKENS } from "../../common/di/token";
const requestService = container.resolve<RequestService>(
  TOKENS.RequestRepository,
);

const router = Router();

router.post(
  "/:receiverId",
  async (req: Request, res: Response, next: NextFunction) => {
    await requestService.sendRequest(
      new Types.ObjectId("69e3e2bb04c0cc6a22359bc2"),
      new Types.ObjectId(req.params.receiverId as string),
    );
    return res.sendStatus(204);
  },
);

router.post(
  "/accept/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    await requestService.acceptRequest(
      new Types.ObjectId("69e3e2bb04c0cc6a22359bc2"),
      new Types.ObjectId(req.params.id as string),
    );
    return res.sendStatus(204);
  },
);

router.delete(
  "/decline/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    await requestService.declineRequest2(
      new Types.ObjectId("69e3e2bb04c0cc6a22359bc2"),
      new Types.ObjectId(req.params.id as string),
    );
    return res.sendStatus(204);
  },
);

router.delete(
  "/remove/:friendId",
  async (req: Request, res: Response, next: NextFunction) => {
    await requestService.removeFriend(
      new Types.ObjectId("69e3e2bb04c0cc6a22359bc2"),
      new Types.ObjectId(req.params.friendId as string),
    );
    return res.sendStatus(204);
  },
);

export default router;
