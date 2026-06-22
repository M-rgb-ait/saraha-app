"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userFriendRepo = exports.UserFriendReqpository = void 0;
const abstract_reository_1 = require("../../abstract.reository");
const user_friend_model_1 = require("./user-friend.model");
class UserFriendReqpository extends abstract_reository_1.AbstractRepository {
    constructor() {
        super(user_friend_model_1.UserFriend);
    }
}
exports.UserFriendReqpository = UserFriendReqpository;
exports.userFriendRepo = new UserFriendReqpository();
