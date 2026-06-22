import { IUserFriend } from "../../../common";
import { AbstractRepository } from "../../abstract.reository";
import { UserFriend } from "./user-friend.model";

export class UserFriendReqpository extends AbstractRepository<IUserFriend> {
  constructor() {
    super(UserFriend);
  }
}
export const userFriendRepo = new UserFriendReqpository();
