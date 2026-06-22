import { Server, Socket } from "socket.io";
import { Server as HttpServer } from "node:http";
import { verify } from "jsonwebtoken";
import { ACCESS_TOKEN_SECRET } from "../config";
import { ICahesProvider } from "../cache/cache.interface";
import { container } from "tsyringe";
import { RedisCahesProvider } from "../cache/redis/redis.service";
import { TOKENS } from "../di/token";

// const messageService = container.resolve<MessageService>(TOKENS.CommentService)
const redisCaheProvider = container.resolve<RedisCahesProvider>(
  TOKENS.RedisCahesProvider,
);

export class RealtimeGateway {
  private readonly _io: Server;
  private readonly cacheProvider: ICahesProvider;

  constructor(server: HttpServer) {
    this.cacheProvider = redisCaheProvider;
    this._io = new Server(server, { cors: { origin: "*" } });
  }

  public establishConnection() {
    this._io.use((socket: Socket, next: any) => {
      try {
        socket.data = verify(socket.handshake.auth.token, ACCESS_TOKEN_SECRET);
        next();
      } catch (error) {
        next(error);
      }
    });

    this._io.on("connection", async (socket: Socket) => {
      console.log("new connection", socket.id);
      // const payload = verify(socket.handshake.auth.token, ACCESS_TOKEN_SECRET);
      let socketIdsLoginUser = `socketIds:${socket.data.sub}`;
      await this.cacheProvider.addToSet(socketIdsLoginUser, socket.id);
      const socketIds =
        await this.cacheProvider.getAllFromSet(socketIdsLoginUser);
      console.log("socketIds", socketIds);
      socket.on("disconnetion", async () => {
        await this.cacheProvider.rmSet(socketIdsLoginUser, socket.id);
        console.log("disconnection", socket.id);
      });
    });
  }
  public get io(): Server {
    return this._io;
  }
}
