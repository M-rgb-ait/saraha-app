"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserGqlType = void 0;
const type_1 = require("graphql/type");
exports.UserGqlType = new type_1.GraphQLObjectType({
    name: "UserQuery",
    fields: {
        _id: { type: type_1.GraphQLID },
        userName: { type: type_1.GraphQLString },
        email: { type: type_1.GraphQLString },
        phoneNumber: { type: type_1.GraphQLString },
        password: { type: type_1.GraphQLString },
        role: { type: type_1.GraphQLString },
        provider: { type: type_1.GraphQLString },
        gender: { type: type_1.GraphQLString },
        profilePic: { type: type_1.GraphQLString },
    },
});
