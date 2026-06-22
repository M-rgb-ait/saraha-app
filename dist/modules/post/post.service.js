"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostService = void 0;
const post_repository_1 = require("../../DB/models/post/post.repository");
const common_1 = require("../../common");
const user_reaction_repository_1 = require("../../DB/models/user-reaction/user.reaction.repository");
const init_1 = require("../../common/notifaction/fierbase/init");
const init_2 = require("../../common/cache/redis/init");
class PostService {
    postRepository;
    userReactionRepository;
    firebasePushNotificationPository;
    cachProvider;
    constructor(postRepository, userReactionRepository, firebasePushNotificationPository, cachProvider) {
        this.postRepository = postRepository;
        this.userReactionRepository = userReactionRepository;
        this.firebasePushNotificationPository = firebasePushNotificationPository;
        this.cachProvider = cachProvider;
    }
    async getPost(postId) {
        return await this.postRepository.getOne({ _id: postId }, {}, { populate: { path: "userId" } });
    }
    async create(createPostDTO, userId) {
        return await this.postRepository.create({ ...createPostDTO, userId });
    }
    async addReaction(addReactionDTO, userId) {
        //check user exite
        const postExist = await this.postRepository.getOne({
            _id: addReactionDTO.postId,
        });
        if (!postExist) {
            throw new common_1.NotFoundExcption("post not found");
        }
        //check user reaction
        const userReaction = await this.userReactionRepository.getOne({
            onModel: common_1.ON_MODEL.Post,
            refId: addReactionDTO.postId,
            userId,
        });
        //if no reaction >> create new reaction
        if (!userReaction) {
            await this.userReactionRepository.create({
                onModel: common_1.ON_MODEL.Post,
                refId: addReactionDTO.postId,
                userId,
                reaction: addReactionDTO.reaction,
            });
            await this.postRepository.updateOne({ _id: addReactionDTO.postId }, { $inc: { reactionsCount: 1 } });
            const fcmTokens = await this.cachProvider.getAllFromSet(`${postExist.userId.toString()}:FCM`);
            await this.firebasePushNotificationPository.sendAll(fcmTokens, {
                title: "recent post you shared",
                body: `${userId.toString()} has react to your post by ${addReactionDTO.reaction}`,
            });
            return;
        }
        // if same reaction >>remove reaction
        if (userReaction.reaction == addReactionDTO.reaction) {
            await this.userReactionRepository.deleteOne({ _id: userReaction._id });
            await this.postRepository.updateOne({ _id: addReactionDTO.postId }, { $inc: { reactionsCount: -1 } });
            return;
        }
        // if defferent reaction>> update reaction
        await this.userReactionRepository.updateOne({ _id: userReaction._id }, { reaction: addReactionDTO.reaction });
        return;
    }
}
exports.PostService = PostService;
exports.default = new PostService(new post_repository_1.PostRepository(), new user_reaction_repository_1.UserReactionRepository(), init_1.firebasePushNotificationProvider, init_2.redisCaheProvider);
