"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postRepo = exports.PostRepository = void 0;
const abstract_reository_1 = require("../../abstract.reository");
const post_model_1 = require("./post.model");
class PostRepository extends abstract_reository_1.AbstractRepository {
    constructor() {
        super(post_model_1.Post);
    }
}
exports.PostRepository = PostRepository;
exports.postRepo = new PostRepository();
