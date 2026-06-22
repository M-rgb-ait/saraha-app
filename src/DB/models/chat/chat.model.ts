import { model, Schema } from "mongoose";
import { IChat } from "../../../common/interfaces/chat.interface";
import { ChatType } from "../../../common/types/chat.type";

const schema = new Schema<IChat>(
  {
    participants: {
      type: [Schema.Types.ObjectId],
      ref: "user",
      required: true,
    },
    chatType: { type: String, enum: ChatType, default: ChatType.Private },
    admin: {
      type: [Schema.Types.ObjectId],
      ref: "User",
      required: function (this) {
        return this.chatType == ChatType.Group;
      },
    },
  },
  { timestamps: true },
);
export const Chat = model("Chat", schema);
