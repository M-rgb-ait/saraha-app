"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserType = void 0;
const type_1 = require("graphql/type");
exports.UserType = new type_1.GraphQLObjectType({
    name: "UserQuery",
    fields: {
        _id: { type: type_1.GraphQLID },
        name: { type: type_1.GraphQLString },
        email: { type: type_1.GraphQLString },
        password: { type: type_1.GraphQLString },
        phoneNumber: { type: type_1.GraphQLString },
    },
});
