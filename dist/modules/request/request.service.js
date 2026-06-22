"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const request_reposiory_1 = require("./../../DB/models/request/request.reposiory");
const common_1 = require("../../common");
const user_friend_repository_1 = require("../../DB/models/user-friend/user-friend.repository");
class RequestService {
    requestRepository;
    userFriendRepository;
    constructor(requestRepository, userFriendRepository) {
        this.requestRepository = requestRepository;
        this.userFriendRepository = userFriendRepository;
    }
    async sendRequest(senderId, receiverId) {
        if (senderId.toString() == receiverId.toString())
            throw new common_1.BadRequestExcption("not allowed to send reuest to yourself");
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
        if (requestExist)
            throw new common_1.ConflictExcption("Request already exists");
        return await this.requestRepository.create({
            sender: senderId,
            receiver: receiverId,
        });
    }
    async acceptRequest(userId, id) {
        const requestExist = await this.requestRepository.getOne({ _id: id });
        if (!requestExist)
            throw new common_1.NotFoundExcption("Request not found");
        if (!requestExist.receiver.equals(userId))
            throw new common_1.UnAuthrizedExcption("you are allowed to accept request");
        await this.requestRepository.deleteOne({ _id: id });
        await this.userFriendRepository.create({
            user: userId,
            friend: requestExist.sender,
        });
    }
    async declineRequest(userId, id) {
        const requestExist = await this.requestRepository.getOne({ _id: id });
        if (!requestExist)
            throw new common_1.NotFoundExcption("Request npt found");
        if (!userId.equals(requestExist.sender) &&
            !userId.equals(requestExist.receiver))
            throw new common_1.UnAuthrizedExcption("are you not allowed to decline request");
        await this.requestRepository.deleteOne({ _id: id });
    }
    async declineRequest2(userId, id) {
        const { deletedCount } = await this.requestRepository.deleteOne({
            _id: id,
            $or: [{ sender: userId }, { receiver: userId }],
        });
        if (deletedCount == 0) {
            throw new common_1.BadRequestExcption("request not found or are you not allowed to decline request");
        }
    }
    async removeFriend(userId, friendId) {
        if (userId.equals(friendId))
            throw new common_1.BadRequestExcption("you are not allowed to remove yourself");
        const { deletedCount } = await this.userFriendRepository.deleteOne({
            $or: [
                { user: userId, friend: friendId },
                { user: friendId, friend: userId },
            ],
        });
        if (deletedCount == 0) {
            throw new common_1.NotFoundExcption("you are not foyndS");
        }
    }
}
exports.default = new RequestService(request_reposiory_1.requestRepo, user_friend_repository_1.userFriendRepo);
