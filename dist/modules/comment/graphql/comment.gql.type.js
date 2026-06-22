"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentGQLType = void 0;
const type_1 = require("graphql/type");
const user_gql_type_1 = require("../../user/graphql/user.gql.type");
const post_gql_type_1 = require("../../post/graphql/post.gql.type");
exports.CommentGQLType = new type_1.GraphQLObjectType({
    name: "CommnetType",
    fields: {
        user: {
            type: user_gql_type_1.UserGqlType,
            resolve: (parent) => {
                return parent.userId;
            },
        },
        post: {
            type: post_gql_type_1.PostGQLType,
            resolve: (parent) => {
                return parent.postId;
            },
        },
        content: { type: type_1.GraphQLString },
        attachments: { type: type_1.GraphQLString },
        mentions: { type: new type_1.GraphQLList(user_gql_type_1.UserGqlType) },
        reactionsCount: { type: type_1.GraphQLInt },
    },
});
