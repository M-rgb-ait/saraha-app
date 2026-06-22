import { Types } from "mongoose";
import { ICloudProvider } from "../../common/cloud/cloud.interface";
import { UserRepository } from "../../DB/models/user/user.repository";
import { NotFoundExcption } from "../../common";
import { UserFriendReqpository } from "../../DB/models/user-friend/user-friend.repository";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../common/di/token";
// import { ChatRepository } from "../../DB/models/chat/cjat.repository";
@injectable()
export class UserService {
  constructor(
    @inject(TOKENS.s3CloudProvider)
    private readonly cloudProvider: ICloudProvider,
    @inject(TOKENS.UserRepository)
    private readonly userRepository: UserRepository,
    @inject(TOKENS.UserFriendRepository)
    private readonly userFriendRepository: UserFriendReqpository,
    // @inject(TOKENS.ChatRepository)
    // private readonly chatRepository: ChatRepository,
  ) {}
  async uploadProfilePic(file: Express.Multer.File, userId: Types.ObjectId) {
    const key = await this.cloudProvider.uploedFile(
      file,
      `userId/${userId.toString()}`,
    );
    const user = await this.userRepository.updateOne(
      { _id: userId },
      { profilePic: key },
      { returnDocument: "before" },
    );
    if (!user) throw new NotFoundExcption("user not found");
    if (user.profilePic) await this.cloudProvider.deleteFile(user.profilePic);
  }
  async profile(userId: Types.ObjectId) {
    const user = await this.userRepository.getOne({ _id: userId });
    const friends = await this.userFriendRepository.getAll(
      { $or: [{ user: userId }, { friend: userId }] },
      {},
      { populate: [{ path: "user" }, { path: "friend" }] },
    );
    return { user, friends };
  }
}
