import { User } from "../../../DB/models/user/user.model";

export const getUser = async () => {
  return {
    id: 1,
    name: "User",
    email: "User.email",
    password: "User.password",
    phone: "User.phone",
  };
};

export const createUser = async (parent: any, args: any) => {
  return await User.create(args);
};
