"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postMutation = void 0;
const type_1 = require("graphql/type");
const post_gql_type_1 = require("./post.gql.type");
const post_service_1 = __importDefault(require("../post.service"));
const mongoose_1 = require("mongoose");
const post_repository_1 = require("../../../DB/models/post/post.repository");
const authentication_middleware_1 = require("../../../middleware/authentication.middleware");
const middleware_1 = require("../../../middleware");
const post_dto_1 = require("../post.dto");
exports.postMutation = {
    addPost: {
        type: post_gql_type_1.PostGQLType,
        args: {
            content: { type: type_1.GraphQLString },
            attachments: { type: new type_1.GraphQLList(type_1.GraphQLString) },
            //   userId: { type: GraphQLString },
            //   postId: { type: GraphQLString },
        },
        resolve: async (_, args, context) => {
            (0, authentication_middleware_1.isAuthGQL)(context);
            await (0, middleware_1.isValidGQL)(post_dto_1.createPostSchema, args);
            return await post_service_1.default.create(args, new mongoose_1.Types.ObjectId(args.userId));
        },
    },
    updatePost: {
        type: post_gql_type_1.PostGQLType,
        args: {
            content: { type: type_1.GraphQLString },
            attachments: { type: new type_1.GraphQLList(type_1.GraphQLString) },
            //   userId: { type: GraphQLString },
            postId: { type: new type_1.GraphQLNonNull(type_1.GraphQLString) },
        },
        resolve: async (_, args) => {
            return await post_repository_1.postRepo.updateOne({ _id: args.postId }, args, {
                returnDocument: "after",
            });
        },
    },
    deletePost: {
        type: type_1.GraphQLBoolean,
        args: {
            postId: { type: new type_1.GraphQLNonNull(type_1.GraphQLString) },
        },
        resolve: async (_, args, context) => {
            (0, authentication_middleware_1.isAuthGQL)(context);
            const userId = context.payload.sub;
            const { deletedCount } = await post_repository_1.postRepo.deleteOne({
                // _id: args.postId,
                _id: args.post,
                userId,
            });
            return !!deletedCount;
        },
    },
};
