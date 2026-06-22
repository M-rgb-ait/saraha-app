import {
  GraphQLBoolean,
  GraphQLList,
  GraphQLNonNull,
  GraphQLString,
} from "graphql/type";
import { PostGQLType } from "./post.gql.type";
import postService from "../post.service";
import { Types } from "mongoose";
import { postRepo } from "../../../DB/models/post/post.repository";
import { isAuthGQL } from "../../../middleware/authentication.middleware";
import { isValidGQL } from "../../../middleware";
import { createPostSchema } from "../post.dto";

export const postMutation = {
  addPost: {
    type: PostGQLType,
    args: {
      content: { type: GraphQLString },
      attachments: { type: new GraphQLList(GraphQLString) },
      //   userId: { type: GraphQLString },
      //   postId: { type: GraphQLString },
    },
    resolve: async (
      _: any,
      args: { content: string; attachments: string[]; userId: string },
      context: any,
    ) => {
      isAuthGQL(context);
      await isValidGQL(createPostSchema, args);
      return await postService.create(args, new Types.ObjectId(args.userId));
    },
  },
  updatePost: {
    type: PostGQLType,
    args: {
      content: { type: GraphQLString },
      attachments: { type: new GraphQLList(GraphQLString) },
      //   userId: { type: GraphQLString },
      postId: { type: new GraphQLNonNull(GraphQLString) },
    },
    resolve: async (
      _: any,
      args: {
        content: string;
        attachments: string[];
        // userId: string;
        postId: string;
      },
    ) => {
      return await postRepo.updateOne({ _id: args.postId }, args, {
        returnDocument: "after",
      });
    },
  },
  deletePost: {
    type: GraphQLBoolean,
    args: {
      postId: { type: new GraphQLNonNull(GraphQLString) },
    },
    resolve: async (_: any, args: { post: string }, context: any) => {
      isAuthGQL(context);
      const userId = context.payload.sub;
      const { deletedCount } = await postRepo.deleteOne({
        // _id: args.postId,
        _id: args.post,
        userId,
      });
      return !!deletedCount;
    },
  },
};
