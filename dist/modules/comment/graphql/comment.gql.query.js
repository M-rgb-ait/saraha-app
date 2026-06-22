"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentGQLQuery = void 0;
// import { GraphQLObjectType } from "graphql/type";
const mongoose_1 = require("mongoose");
const comment_service_1 = __importDefault(require("../comment.service"));
const comment_gql_type_1 = require("./comment.gql.type");
exports.CommentGQLQuery = {
    // name: "CommnetType",
    Comment: {
        type: comment_gql_type_1.CommentGQLType,
        resolve: async () => {
            await comment_service_1.default.getComment(new mongoose_1.Types.ObjectId("69e3e2bb04c0cc6a22359bc2"));
        },
    },
};
