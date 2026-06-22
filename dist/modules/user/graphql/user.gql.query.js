"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userGQLQoery = void 0;
const mongoose_1 = require("mongoose");
const user_service_1 = __importDefault(require("../user.service"));
const user_gql_type_1 = require("./user.gql.type");
exports.userGQLQoery = {
    user: {
        type: user_gql_type_1.UserGqlType,
        resolve: async () => {
            return await user_service_1.default.profile(new mongoose_1.Types.ObjectId("69e3e2bb04c0cc6a22359bc2"));
        },
    },
};
