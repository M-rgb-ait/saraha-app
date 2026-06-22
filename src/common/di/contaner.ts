import { container } from "tsyringe";
import { UserService } from "../../modules/user/user.service";
import { AuthService } from "../../modules/auth/auth.service";
import { PostService } from "../../modules/post/post.service";
import { ChatService } from "../../modules/chat/chat.service";
import { CommentSevice } from "../../modules/comment/comment.service";
import { RequestService } from "../../modules/request/request.service";
import { UserRepository } from "../../DB/models/user/user.repository";
import { ChatRepository } from "../../DB/models/chat/cjat.repository";
import { PostRepository } from "../../DB/models/post/post.repository";
import { CommentRepository } from "../../DB/models/comment/comment.repository";
import { MessageRepository } from "../../DB/models/message/message.respository";
import { RequestRepository } from "../../DB/models/request/request.reposiory";
import { UserFriendReqpository } from "../../DB/models/user-friend/user-friend.repository";
import { UserReactionRepository } from "../../DB/models/user-reaction/user.reaction.repository";
import { TOKENS } from "./token";
import { NodemailerProvider } from "../email/nodemailer/nodemailer.service";
import { RedisCahesProvider } from "../cache/redis/redis.service";
import { FirebasePushNotificationProvider } from "../notifaction/fierbase/fierbase.service";
import { S3CloudProvider } from "../cloud/c3/c3.service";
//service
container.registerSingleton(TOKENS.UserService, UserService);
container.registerSingleton(TOKENS.AuthService, AuthService);
container.registerSingleton(TOKENS.PostService, PostService);
container.registerSingleton(TOKENS.ChatService, ChatService);
container.registerSingleton(TOKENS.CommentService, CommentSevice);
container.registerSingleton(TOKENS.RequestService, RequestService);
//repository
container.registerSingleton(TOKENS.UserRepository, UserRepository);
container.registerSingleton(TOKENS.ChatRepository, ChatRepository);
container.registerSingleton(TOKENS.PostRepository, PostRepository);
container.registerSingleton(TOKENS.CommentRepository, CommentRepository);
container.registerSingleton(TOKENS.MessageRepository, MessageRepository);
container.registerSingleton(TOKENS.RequestRepository, RequestRepository);
container.registerSingleton(TOKENS.UserFriendRepository, UserFriendReqpository);
container.registerSingleton(
  TOKENS.UserReactionRepository,
  UserReactionRepository,
);
//utiles
container.registerSingleton(TOKENS.NodeMailerProvider, NodemailerProvider);
container.registerSingleton(TOKENS.RedisCahesProvider, RedisCahesProvider);
container.registerSingleton(
  TOKENS.FirebasePushNotificationProvider,
  FirebasePushNotificationProvider,
);
container.registerSingleton(TOKENS.s3CloudProvider, S3CloudProvider);
export { container };
