import z from "zod";
import { BadRequestExcption, SYS_REACTION } from "../../common";
import { Types } from "mongoose";

export interface CreatePostDTO {
  //userid will be requses token
  content?: string;
  attachments: string[];
}

export const createPostSchema = z
  .object({
    content: z.string().optional(),
    attachments: z.array(z.string()).optional(),
  })
  .refine((data) => {
    const { content, attachments } = data;
    if (!content && (!attachments || attachments.length === 0)) {
      throw new BadRequestExcption("Content or attachment must be provided");
    }
    return true;
  });

export interface AddReactionDTO {
  postId: Types.ObjectId;
  reaction: SYS_REACTION;
}
