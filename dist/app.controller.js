"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrap = bootstrap;
const express_1 = __importDefault(require("express"));
const modules_1 = require("./modules");
const common_1 = require("./common");
const connection_1 = require("./DB/connection");
const redies_connection_1 = require("./DB/redies.connection");
const node_util_1 = require("node:util");
const node_stream_1 = require("node:stream");
const init_1 = require("./common/cloud/c3/init");
const cors_1 = __importDefault(require("cors"));
const type_1 = require("graphql/type");
const express_2 = require("graphql-http/lib/use/express");
const init_2 = require("./common/notifaction/fierbase/init");
const user_gql_query_1 = require("./modules/user/graphql/user.gql.query");
const post_gql_query_1 = require("./modules/post/graphql/post.gql.query.");
const comment_gql_query_1 = require("./modules/comment/graphql/comment.gql.query");
const post_gql_mutation_1 = require("./modules/post/graphql/post.gql.mutation");
const realtime_gateway_1 = require("./common/realtime-gatewat/realtime.gateway");
const pipeLineProvider = (0, node_util_1.promisify)(node_stream_1.pipeline);
function bootstrap() {
    console.log("Hellow");
    const app = (0, express_1.default)();
    const port = 3000;
    app.use("/uploads/*paths", async (req, res, next) => {
        console.log("params", req.params.paths);
        let Key = req.params.paths.join("/");
        console.log("merged-params", Key);
        const fileExist = await init_1.s3CloudProvider.getFile(Key);
        if (!fileExist) {
            throw new common_1.NotFoundExcption("file not found");
        }
        await pipeLineProvider(fileExist, res);
    });
    (0, connection_1.connectDB)();
    (0, redies_connection_1.redisConnect)();
    let query = new type_1.GraphQLObjectType({
        name: "RootQuery",
        fields: {
            ...user_gql_query_1.userGQLQoery,
            ...post_gql_query_1.postGQLQuery,
            ...comment_gql_query_1.CommentGQLQuery,
        },
    });
    let mutation = new type_1.GraphQLObjectType({
        name: "RootMutation",
        fields: {
            ...post_gql_mutation_1.postMutation,
        },
    });
    let schema = new type_1.GraphQLSchema({
        query,
        mutation,
    });
    app.all("/qraphql", (0, express_2.createHandler)({
        context: (req) => {
            const headers = req.headers;
            return { x: 1, headers };
        },
        schema,
        formatError: (error) => {
            return {
                message: error.message,
                success: false,
                satusCode: error.cause || 500,
            };
        },
    }));
    app.use(express_1.default.json());
    app.use((0, cors_1.default)({ origin: "*" }));
    app.post("/send-notification", async (req, res, next) => {
        let fcmToken = req.body.token;
        await init_2.firebasePushNotificationProvider.send(fcmToken, {
            body: `welcome to firebase push notification you receive this notification at ${new Date()}`,
            title: "firebase notification",
        });
        res.sendStatus(204);
    });
    app.use("/auth", modules_1.authRouter);
    app.use("/post", modules_1.postRouter);
    app.use("/comment", modules_1.commentRouter);
    app.use("/request", modules_1.requestRouter);
    app.use("/user", modules_1.userRouter);
    app.use((error, req, res, next) => {
        return res.status(error.cause || 500).json({
            message: error.message,
            success: false,
            details: error instanceof common_1.BadRequestExcption ? error.details : undefined,
        });
    });
    const server = app.listen(port, () => {
        console.log("application is running on port", port);
    });
    const realTimeGateway = new realtime_gateway_1.RealtimeGateway(server);
    const io = realTimeGateway.io;
}
