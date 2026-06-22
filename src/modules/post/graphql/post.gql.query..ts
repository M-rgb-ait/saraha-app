import { Types } from "mongoose";
import { PostGQLType } from "./post.gql.type";
import { container } from "tsyringe";
import { TOKENS } from "../../../common/di/token";
import { PostService } from "../post.service";
const postService = container.resolve<PostService>(TOKENS.PostService);

export const postGQLQuery = {
  post: {
    type: PostGQLType,
    resolve: async () => {
      return await postService.getPost(
        new Types.ObjectId("69e3e2bb04c0cc6a22359bc2"),
      );
    },
  },
};
