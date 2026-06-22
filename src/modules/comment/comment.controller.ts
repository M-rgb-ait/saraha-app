import { NextFunction, Request, Response, Router } from "express";
import { Types } from "mongoose";
import { addReaction } from "../../common";
import { container } from "tsyringe";
import { CommentSevice } from "./comment.service";
import { TOKENS } from "../../common/di/token";
import { CommentRepository } from "../../DB/models/comment/comment.repository";

//express v4.x.x >> /:parentId?
//express v5.x.x >> {/:parentId}
const commentService = container.resolve<CommentSevice>(TOKENS.CommentService);
const commentRepo = container.resolve<CommentRepository>(
  TOKENS.CommentRepository,
);

const router = Router({ mergeParams: true });
router.post(
  "/add-reaction",
  async (req: Request, res: Response, next: NextFunction) => {
    await addReaction(
      req.body,
      new Types.ObjectId("69e7ca68441f3288cd192f63"),
      commentRepo,
    );
    return res.sendStatus(204);
  },
);
//url= /comment/postId/parentId
//url= /comment/postId
router.post(
  "{/:parentId}",
  async (req: Request, res: Response, next: NextFunction) => {
    const createComment = await commentService.create(
      req.body,
      req.params,
      new Types.ObjectId("69e7ca68441f3288cd192f63"),
    );
    return res.sendStatus(201).json({ data: createComment });
  },
);
router.get(
  "/:postId{/:parentId}",
  async (req: Request, res: Response, next: NextFunction) => {
    const comments = await commentService.getAll(req.params);
    return res.status(200).json({ success: true, data: comments });
  },
);
router.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    await commentService.delete(
      new Types.ObjectId(req.params.id as string),
      new Types.ObjectId("69e7ca68441f3288cd192f63"),
    );
    return res.sendStatus(204);
  },
);
export default router;
