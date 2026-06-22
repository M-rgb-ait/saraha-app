import {
  GraphQLInt,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from "graphql/type";
import { UserGqlType } from "../../user/graphql/user.gql.type";
import { PostGQLType } from "../../post/graphql/post.gql.type";
export const CommentGQLType = new GraphQLObjectType({
  name: "CommnetType",
  fields: {
    user: {
      type: UserGqlType,
      resolve: (parent: any) => {
        return parent.userId;
      },
    },
    post: {
      type: PostGQLType,
      resolve: (parent: any) => {
        return parent.postId;
      },
    },
    content: { type: GraphQLString },
    attachments: { type: GraphQLString },
    mentions: { type: new GraphQLList(UserGqlType) },
    reactionsCount: { type: GraphQLInt },
  },
});
