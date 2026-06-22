"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentRepo = exports.CommentRepository = void 0;
const abstract_reository_1 = require("../../abstract.reository");
const comment_models_1 = require("./comment.models");
class CommentRepository extends abstract_reository_1.AbstractRepository {
    constructor() {
        super(comment_models_1.Comment);
    }
}
exports.CommentRepository = CommentRepository;
exports.commentRepo = new CommentRepository();
