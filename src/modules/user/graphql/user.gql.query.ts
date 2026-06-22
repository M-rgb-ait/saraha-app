import { Types } from "mongoose";
import { UserGqlType } from "./user.gql.type";
import { container } from "tsyringe";
import { TOKENS } from "../../../common/di/token";
import { UserService } from "../user.service";

const userService = container.resolve<UserService>(TOKENS.UserService);

export const userGQLQoery = {
  user: {
    type: UserGqlType,
    resolve: async () => {
      return await userService.profile(
        new Types.ObjectId("69e3e2bb04c0cc6a22359bc2"),
      );
    },
  },
};
