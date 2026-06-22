export const TOKENS = {
  //service
  UserService: Symbol.for("UserService"),
  ChatService: Symbol.for("ChatService"),
  AuthService: Symbol.for("AuthService"),
  PostService: Symbol.for("PostService"),
  CommentService: Symbol.for("CommentService"),
  // MessageService:Symbol.for("MessageService"),
  RequestService: Symbol.for("RequestService"),

  // respository
  UserRepository: Symbol.for("UserRepository"),
  ChatRepository: Symbol.for("ChatRepository"),
  PostRepository: Symbol.for("PostRepository"),
  CommentRepository: Symbol.for("CommentRepository"),
  MessageRepository: Symbol.for("MessageRepository"),
  RequestRepository: Symbol.for("RequestRepository"),
  UserFriendRepository: Symbol.for("UserFriendRepository"),
  UserReactionRepository: Symbol.for("UserReactionRepository"),
  //utils
  NodeMailerProvider: Symbol.for("NodeMailerProvider"),
  RedisCahesProvider: Symbol.for("RedisCahesProvider"),
  FirebasePushNotificationProvider: Symbol.for(
    "FirebasePushNotificationProvider",
  ),
  s3CloudProvider: Symbol.for("s3CloudProvider"),
};
