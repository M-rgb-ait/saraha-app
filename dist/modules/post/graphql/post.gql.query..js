"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postGQLQuery = void 0;
const mongoose_1 = require("mongoose");
const post_service_1 = __importDefault(require("../../post/post.service"));
const post_gql_type_1 = require("./post.gql.type");
exports.postGQLQuery = {
    post: {
        type: post_gql_type_1.PostGQLType,
        resolve: async () => {
            return await post_service_1.default.getPost(new mongoose_1.Types.ObjectId("69e3e2bb04c0cc6a22359bc2"));
        },
    },
};
