import { Types } from "mongoose";
import { CreateCommentDTO } from "./comment.dto";
import { PostRepository } from "../../DB/models/post/post.repository";
import { CommentRepository } from "../../DB/models/comment/comment.repository";
import { IPost, NotFoundExcption, UnAuthrizedExcption } from "../../common";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../common/di/token";

@injectable()
export class CommentSevice {
  constructor(
    @inject(TOKENS.PostRepository)
    private readonly postRepository: PostRepository,
    @inject(TOKENS.CommentRepository)
    private readonly commentRepository: CommentRepository,
  ) {}
  async create(
    createCommentDTO: CreateCommentDTO,
    params: any,
    userId: Types.ObjectId,
  ) {
    //post check exist

    if (params.postId) {
      const postExist = await this.postRepository.getOne({
        _id: params.postId,
      });
      if (!postExist) throw new NotFoundExcption("post not found");
    }
    //if parent>>reply check exiset
    let parantCommentExist = undefined;
    if (params.parentId) {
      parantCommentExist = await this.commentRepository.getOne({
        _id: params.parentId,
      });
      if (!parantCommentExist) throw new NotFoundExcption("comment not found");
    }
    //if on throe error
    //if yes create commet
    return await this.commentRepository.create({
      ...createCommentDTO,
      ...params,
      userId,
      postId: params.postId || parantCommentExist?.postId,
    });
  }
  async getAll(params: any) {
    const comment = await this.commentRepository.getAll({
      postId: params.postId,
      parentId: params.parentId,
    });
    if (comment.length == 0) throw new NotFoundExcption("no comment");
    return comment;
  }
  // delete comment
  async delete(id: Types.ObjectId, userId: Types.ObjectId) {
    //check comment
    const commentExite = await this.commentRepository.getOne(
      { _id: id },
      {},
      { populate: [{ path: "postId" }] },
    );
    if (!commentExite) throw new NotFoundExcption("comment not found");
    let commentAuthor = commentExite.userId.toString();
    let postAuthor = (commentExite.postId as IPost[])[0]?.userId.toString();
    if (![postAuthor, commentAuthor].includes(userId.toString())) {
      throw new UnAuthrizedExcption("you are not allowed delete this comment");
    }
    // delete comment
    await this.commentRepository.deleteOne({ _id: id });
  }
  async getComment(commentId: Types.ObjectId) {
    return await this.commentRepository.getOne(
      { _id: commentId },
      {},
      {
        populate: [
          { path: "userId" },
          { path: "postId", populate: [{ path: "userId" }] },
        ],
      },
    );
  }
}
