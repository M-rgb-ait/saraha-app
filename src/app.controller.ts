import "reflect-metadata";
import express, { NextFunction, Request, Response } from "express";
import {
  authRouter,
  chatRouter,
  commentRouter,
  postRouter,
  requestRouter,
  userRouter,
} from "./modules";
import { BadRequestExcption, NotFoundExcption } from "./common";
import { connectDB } from "./DB/connection";
import { redisConnect } from "./DB/redies.connection";
import { promisify } from "node:util";
import { pipeline } from "node:stream";
import cors from "cors";
import { GraphQLObjectType, GraphQLSchema } from "graphql/type";
import { createHandler } from "graphql-http/lib/use/express";
import { userGQLQoery } from "./modules/user/graphql/user.gql.query";
import { postGQLQuery } from "./modules/post/graphql/post.gql.query.";
import { CommentGQLQuery } from "./modules/comment/graphql/comment.gql.query";
import { postMutation } from "./modules/post/graphql/post.gql.mutation";
import { GraphQLError } from "graphql";
import { RealtimeGateway } from "./common/realtime-gatewat/realtime.gateway";
import { container } from "tsyringe";
import { FirebasePushNotificationProvider } from "./common/notifaction/fierbase/fierbase.service";
import { TOKENS } from "./common/di/token";
import { S3CloudProvider } from "./common/cloud/c3/c3.service";
const pipeLineProvider = promisify(pipeline);

const firebasePushNotificationProvider =
  container.resolve<FirebasePushNotificationProvider>(
    TOKENS.FirebasePushNotificationProvider,
  );
const s3CloudProvider = container.resolve<S3CloudProvider>(
  TOKENS.s3CloudProvider,
);

export function bootstrap() {
  console.log("Hellow");
  const app = express();
  const port = 3000;

  app.use(
    "/uploads/*paths",
    async (req: Request, res: Response, next: NextFunction) => {
      console.log("params", req.params.paths);
      let Key = (req.params.paths as string[]).join("/");
      console.log("merged-params", Key);
      const fileExist = await s3CloudProvider.getFile(Key);
      if (!fileExist) {
        throw new NotFoundExcption("file not found");
      }
      await pipeLineProvider(fileExist, res);
    },
  );

  connectDB();
  redisConnect();

  let query = new GraphQLObjectType({
    name: "RootQuery",
    fields: {
      ...userGQLQoery,
      ...postGQLQuery,
      ...CommentGQLQuery,
    },
  });
  let mutation = new GraphQLObjectType({
    name: "RootMutation",
    fields: {
      ...postMutation,
    },
  });
  let schema = new GraphQLSchema({
    query,
    mutation,
  });
  app.all(
    "/qraphql",
    createHandler({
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
        } as unknown as GraphQLError;
      },
    }),
  );

  app.use(express.json());
  app.use(cors({ origin: "*" }));
  app.post(
    "/send-notification",
    async (req: Request, res: Response, next: NextFunction) => {
      let fcmToken = req.body.token;
      await firebasePushNotificationProvider.send(fcmToken, {
        body: `welcome to firebase push notification you receive this notification at ${new Date()}`,
        title: "firebase notification",
      });
      res.sendStatus(204);
    },
  );
  app.use("/auth", authRouter);
  app.use("/post", postRouter);
  app.use("/comment", commentRouter);
  app.use("/request", requestRouter);
  app.use("/user", userRouter);
  app.use("/chat", chatRouter);
  //(_req and _next) not use
  app.use((error: Error, _req: Request, res: Response, _next: NextFunction) => {
    return res.status((error.cause as number) || 500).json({
      message: error.message,
      success: false,
      details: error instanceof BadRequestExcption ? error.details : undefined,
    });
  });

  const server = app.listen(port, () => {
    console.log("application is running on port", port);
  });
  const realTimeGateway = new RealtimeGateway(server);
  realTimeGateway.establishConnection();
}
