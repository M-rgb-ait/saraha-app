import { createClient } from "redis";
import { REDIS_URL } from "../common";

export const redisClient = createClient({
  url: REDIS_URL,
});

export async function redisConnect() {
  redisClient
    .connect()
    .then(() => {
      console.log("redis connected successfully");
    })
    .catch((err) => {
      console.log("fail to connect to DB");
    });
}
