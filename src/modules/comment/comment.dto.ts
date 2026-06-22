import { Types } from "mongoose";

export interface CreateCommentDTO {
  contant?: string;
  attachment?: string;
  mentions?: Types.ObjectId[];
}
