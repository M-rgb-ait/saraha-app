"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const post_repository_1 = require("../../DB/models/post/post.repository");
const comment_repository_1 = require("../../DB/models/comment/comment.repository");
const common_1 = require("../../common");
class CommentSevice {
    postRepository;
    commentRepository;
    constructor(postRepository, commentRepository) {
        this.postRepository = postRepository;
        this.commentRepository = commentRepository;
    }
    async create(createCommentDTO, params, userId) {
        //post check exist
        if (params.postId) {
            const postExist = await this.postRepository.getOne({
                _id: params.postId,
            });
            if (!postExist)
                throw new common_1.NotFoundExcption("post not found");
        }
        //if parent>>reply check exiset
        let parantCommentExist = undefined;
        if (params.parentId) {
            parantCommentExist = await this.commentRepository.getOne({
                _id: params.parentId,
            });
            if (!parantCommentExist)
                throw new common_1.NotFoundExcption("comment not found");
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
    async getAll(params) {
        const comment = await this.commentRepository.getAll({
            postId: params.postId,
            parentId: params.parentId,
        });
        if (comment.length == 0)
            throw new common_1.NotFoundExcption("no comment");
        return comment;
    }
    // delete comment
    async delete(id, userId) {
        //check comment
        const commentExite = await this.commentRepository.getOne({ _id: id }, {}, { populate: [{ path: "postId" }] });
        if (!commentExite)
            throw new common_1.NotFoundExcption("comment not found");
        let commentAuthor = commentExite.userId.toString();
        let postAuthor = commentExite.postId[0]?.userId.toString();
        if (![postAuthor, commentAuthor].includes(userId.toString())) {
            throw new common_1.UnAuthrizedExcption("you are not allowed delete this comment");
        }
        // delete comment
        await this.commentRepository.deleteOne({ _id: id });
    }
    async getComment(commentId) {
        return await this.commentRepository.getOne({ _id: commentId }, {}, {
            populate: [
                { path: "userId" },
                { path: "postId", populate: [{ path: "userId" }] },
            ],
        });
    }
}
exports.default = new CommentSevice(new post_repository_1.PostRepository(), new comment_repository_1.CommentRepository());
