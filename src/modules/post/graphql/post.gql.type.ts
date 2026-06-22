import {
  GraphQLInt,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from "graphql/type";
import { UserGqlType } from "../../user/graphql/user.gql.type";
export const PostGQLType = new GraphQLObjectType({
  name: "PostType",
  fields: {
    content: { type: GraphQLString },
    attachments: { type: new GraphQLList(GraphQLString) },
    reactionsCount: { type: GraphQLInt },
    commentsCount: { type: GraphQLInt },
    sharesCount: { type: GraphQLInt },
    user: {
      type: UserGqlType,
      resolve: (parent: any) => {
        return parent.userId;
      },
    },
  },
});
