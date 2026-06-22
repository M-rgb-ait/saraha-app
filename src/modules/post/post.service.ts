import { Types } from "mongoose";
import { AddReactionDTO, CreatePostDTO } from "./post.dto";
import { PostRepository } from "../../DB/models/post/post.repository";
import { NotFoundExcption, ON_MODEL } from "../../common";
import { UserReactionRepository } from "../../DB/models/user-reaction/user.reaction.repository";
import { FirebasePushNotificationProvider } from "../../common/notifaction/fierbase/fierbase.service";
import { ICahesProvider } from "../../common/cache/cache.interface";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../common/di/token";
@injectable()
export class PostService {
  constructor(
    @inject(TOKENS.PostRepository)
    private readonly postRepository: PostRepository,
    @inject(TOKENS.UserReactionRepository)
    @inject(TOKENS.UserReactionRepository)
    private readonly userReactionRepository: UserReactionRepository,
    @inject(TOKENS.FirebasePushNotificationProvider)
    private readonly firebasePushNotificationPository: FirebasePushNotificationProvider,
    @inject(TOKENS.RedisCahesProvider)
    private readonly cachProvider: ICahesProvider,
  ) {}
  async getPost(postId: Types.ObjectId) {
    return await this.postRepository.getOne(
      { _id: postId },
      {},
      { populate: { path: "userId" } },
    );
  }
  async create(createPostDTO: CreatePostDTO, userId: Types.ObjectId) {
    return await this.postRepository.create({ ...createPostDTO, userId });
  }
  async addReaction(addReactionDTO: AddReactionDTO, userId: Types.ObjectId) {
    //check user exite
    const postExist = await this.postRepository.getOne({
      _id: addReactionDTO.postId,
    });
    if (!postExist) {
      throw new NotFoundExcption("post not found");
    }
    //check user reaction
    const userReaction = await this.userReactionRepository.getOne({
      onModel: ON_MODEL.Post,
      refId: addReactionDTO.postId,
      userId,
    });
    //if no reaction >> create new reaction
    if (!userReaction) {
      await this.userReactionRepository.create({
        onModel: ON_MODEL.Post,
        refId: addReactionDTO.postId,
        userId,
        reaction: addReactionDTO.reaction,
      });
      await this.postRepository.updateOne(
        { _id: addReactionDTO.postId },
        { $inc: { reactionsCount: 1 } },
      );
      const fcmTokens = await this.cachProvider.getAllFromSet(
        `${postExist.userId.toString()}:FCM`,
      );
      await this.firebasePushNotificationPository.sendAll(fcmTokens, {
        title: "recent post you shared",
        body: `${userId.toString()} has react to your post by ${addReactionDTO.reaction}`,
      });
      return;
    }
    // if same reaction >>remove reaction
    if (userReaction.reaction == addReactionDTO.reaction) {
      await this.userReactionRepository.deleteOne({ _id: userReaction._id });
      await this.postRepository.updateOne(
        { _id: addReactionDTO.postId },
        { $inc: { reactionsCount: -1 } },
      );
      return;
    }
    // if defferent reaction>> update reaction
    await this.userReactionRepository.updateOne(
      { _id: userReaction._id },
      { reaction: addReactionDTO.reaction },
    );
    return;
  }
}
