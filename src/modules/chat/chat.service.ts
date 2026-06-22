import { Types } from "mongoose";
import { ChatRepository } from "../../DB/models/chat/cjat.repository";
import { MessageRepository } from "../../DB/models/message/message.respository";
import { NotFoundExcption } from "../../common";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../common/di/token";
@injectable()
export class ChatService {
  constructor(
    @inject(TOKENS.ChatRepository)
    private readonly chatRepository: ChatRepository,
    @inject(TOKENS.MessageRepository)
    private readonly messageRepository: MessageRepository,
  ) {}
  async getChat(userId: Types.ObjectId, loginUser: Types.ObjectId) {
    const chat = await this.chatRepository.getOne({
      participants: { $all: [userId, loginUser] },
    });
    if (!chat) {
      throw new NotFoundExcption("chat not exist");
    }
    const message = await this.getMessages(userId, loginUser, chat._id);
    return { chat, message };
  }
  private async getMessages(
    userId: Types.ObjectId,
    loginUser: Types.ObjectId,
    chatId: Types.ObjectId,
  ) {
    return await this.messageRepository.getAll(
      {
        $or: [{ sender: userId }, { sender: loginUser }],
        chat: chatId,
      },
      {},
      { limit: 10, sort: { createAt: -1 } },
    );
  }
}
