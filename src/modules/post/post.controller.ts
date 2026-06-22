import { NextFunction, Request, Response, Router } from "express";
import { isValid } from "../../middleware";
import { createPostSchema } from "./post.dto";
import { Types } from "mongoose";
import { default as commentRouter } from "../comment/comment.controller";
import { container } from "tsyringe";
import { PostService } from "./post.service";
import { TOKENS } from "../../common/di/token";
const postService = container.resolve<PostService>(TOKENS.PostService);

const router = Router(); //sub app

router.use("/:postId/comment", commentRouter);
router.post(
  "/",
  isValid(createPostSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    const createPost = await postService.create(
      req.body,
      new Types.ObjectId("69e3e2bb04c0cc6a22359bc2"),
    );
    return res.status(201).json({
      message: "post create successfully",
      success: true,
      data: { createPost },
    });
  },
);
router.post(
  "/reaction",
  async (req: Request, res: Response, next: NextFunction) => {
    await postService.addReaction(
      req.body,
      new Types.ObjectId("69e3e2bb04c0cc6a22359bc2"),
    );
    return res.sendStatus(204);
  },
);

export default router;
