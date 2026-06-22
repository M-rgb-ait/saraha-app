import { model, Schema } from "mongoose";
import { IUser, SYS_GENDER, SYS_PROVIDER, SYS_ROLS } from "../../../common";

const schema = new Schema<IUser>(
  {
    userName: { type: String, required: true, minLength: 2, maxLength: 20 },
    email: { type: String, required: true },
    phoneNumber: { type: String },
    password: {
      type: String,
      required: function () {
        if (this.provider == SYS_PROVIDER.googel) return false;
        return true;
      },
    },
    role: { type: Number, enum: SYS_ROLS, default: SYS_ROLS.user },
    provider: {
      type: Number,
      enum: SYS_PROVIDER,
      default: SYS_PROVIDER.system,
    },
    gender: { type: Number, enum: SYS_GENDER, default: SYS_GENDER.male },
  },
  { timestamps: true },
);
export const User = model("User", schema);
