"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const init_1 = require("../../common/cloud/c3/init");
const user_repository_1 = require("../../DB/models/user/user.repository");
const common_1 = require("../../common");
class UserService {
    cloudProvider;
    userRepository;
    constructor(cloudProvider, userRepository) {
        this.cloudProvider = cloudProvider;
        this.userRepository = userRepository;
    }
    async uploadProfilePic(file, userId) {
        const key = await this.cloudProvider.uploedFile(file, `userId/${userId.toString()}`);
        const user = await this.userRepository.updateOne({ _id: userId }, { profilePic: key }, { returnDocument: "before" });
        if (!user)
            throw new common_1.NotFoundExcption("user not found");
        if (user.profilePic)
            await this.cloudProvider.deleteFile(user.profilePic);
    }
    async profile(userId) {
        return await this.userRepository.getOne({ _id: userId });
    }
}
exports.default = new UserService(init_1.s3CloudProvider, user_repository_1.userRepo);
