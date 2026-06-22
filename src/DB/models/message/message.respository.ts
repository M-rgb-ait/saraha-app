// import { injectable } from "tsyringe";
import { IMessage } from "../../../common/interfaces/message.interface";
import { AbstractRepository } from "../../abstract.reository";
import { Message } from "./message.model";
// @injectable()
export class MessageRepository extends AbstractRepository<IMessage> {
  constructor() {
    super(Message);
  }
}
export const messageRepo = new MessageRepository();
