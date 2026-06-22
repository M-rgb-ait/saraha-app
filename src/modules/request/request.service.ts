import { Types } from "mongoose";
import { RequestRepository } from "../../DB/models/request/request.reposiory";
import {
  BadRequestExcption,
  ConflictExcption,
  NotFoundExcption,
  UnAuthrizedExcption,
} from "../../common";
import { UserFriendReqpository } from "../../DB/models/user-friend/user-friend.repository";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../common/di/token";
@injectable()
export class RequestService {
  constructor(
    @inject(TOKENS.RequestRepository)
    private readonly requestRepository: RequestRepository,
    @inject(TOKENS.UserFriendRepository)
    private readonly userFriendRepository: UserFriendReqpository,
  ) {}

  async sendRequest(senderId: Types.ObjectId, receiverId: Types.ObjectId) {
    if (senderId.toString() == receiverId.toString())
      throw new BadRequestExcption("not allowed to send reuest to yourself");
    const userFriend = await this.userFriendRepository.getOne({
      $or: [
        { user: senderId, friend: receiverId },
        { user: receiverId, friend: senderId },
      ],
    });
    const requestExist = await this.requestRepository.getOne({
      $or: [
        { sender: senderId, receiver: receiverId },
        { sender: receiverId, receiver: senderId },
      ],
    });
    if (requestExist) throw new ConflictExcption("Request already exists");
    return await this.requestRepository.create({
      sender: senderId,
      receiver: receiverId,
    });
  }

  async acceptRequest(userId: Types.ObjectId, id: Types.ObjectId) {
    const requestExist = await this.requestRepository.getOne({ _id: id });
    if (!requestExist) throw new NotFoundExcption("Request not found");
    if (!requestExist.receiver.equals(userId))
      throw new UnAuthrizedExcption("you are allowed to accept request");
    await this.requestRepository.deleteOne({ _id: id });
    await this.userFriendRepository.create({
      user: userId,
      friend: requestExist.sender,
    });
  }

  async declineRequest(userId: Types.ObjectId, id: Types.ObjectId) {
    const requestExist = await this.requestRepository.getOne({ _id: id });
    if (!requestExist) throw new NotFoundExcption("Request npt found");
    if (
      !userId.equals(requestExist.sender) &&
      !userId.equals(requestExist.receiver)
    )
      throw new UnAuthrizedExcption("are you not allowed to decline request");
    await this.requestRepository.deleteOne({ _id: id });
  }

  async declineRequest2(userId: Types.ObjectId, id: Types.ObjectId) {
    const { deletedCount } = await this.requestRepository.deleteOne({
      _id: id,
      $or: [{ sender: userId }, { receiver: userId }],
    });
    if (deletedCount == 0) {
      throw new BadRequestExcption(
        "request not found or are you not allowed to decline request",
      );
    }
  }

  async removeFriend(userId: Types.ObjectId, friendId: Types.ObjectId) {
    if (userId.equals(friendId))
      throw new BadRequestExcption("you are not allowed to remove yourself");
    const { deletedCount } = await this.userFriendRepository.deleteOne({
      $or: [
        { user: userId, friend: friendId },
        { user: friendId, friend: userId },
      ],
    });
    if (deletedCount == 0) {
      throw new NotFoundExcption("you are not foyndS");
    }
  }
}
