import { injectable } from "tsyringe";
import { IChat } from "../../../common/interfaces/chat.interface";
import { AbstractRepository } from "../../abstract.reository";
import { Chat } from "./chat.model";
@injectable()
export class ChatRepository extends AbstractRepository<IChat> {
  constructor() {
    super(Chat);
  }
}
