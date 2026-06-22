// import { GraphQLObjectType } from "graphql/type";
import { Types } from "mongoose";
import { CommentGQLType } from "./comment.gql.type";
import { container } from "tsyringe";
import { CommentSevice } from "../comment.service";
import { TOKENS } from "../../../common/di/token";
const commentService = container.resolve<CommentSevice>(TOKENS.CommentService);

export const CommentGQLQuery = {
  // name: "CommnetType",
  Comment: {
    type: CommentGQLType,
    resolve: async () => {
      await commentService.getComment(
        new Types.ObjectId("69e3e2bb04c0cc6a22359bc2"),
      );
    },
  },
};
