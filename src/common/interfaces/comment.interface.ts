import { Types } from "mongoose";
import { IPost } from "./post.interfaces";

export interface IComment {
  userId: Types.ObjectId;
  postId: Types.ObjectId | IPost[];
  parentId?: Types.ObjectId | undefined;
  content?: string;
  attachment?: string;
  mentaion?: Types.ObjectId[];
  reactionsCount: number;
}
