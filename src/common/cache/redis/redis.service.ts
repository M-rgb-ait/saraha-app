import { createClient, RedisClientType } from "redis";
import { ICahesProvider } from "../cache.interface";
import { injectable } from "tsyringe";
import { REDIS_URL } from "../../config";

@injectable()
export class RedisCahesProvider implements ICahesProvider {
  private client: RedisClientType;

  constructor() {
    this.client = createClient({
      url: REDIS_URL,
    });
    this.client.connect().catch((err) => {
      console.log(err);
    });
  }
  async delete(key: string): Promise<void> {
    await this.client.del(key);
  }
  async get(key: string): Promise<string | null> {
    return await this.client.get(key);
  }
  async set(key: string, value: string, ttlSeconds: number): Promise<void> {
    if (ttlSeconds) {
      await this.client.set(key, value, { EX: ttlSeconds });
    }
    await this.client.set(key, value);
  }
  async addToSet(key: string, value: string): Promise<void> {
    await this.client.sAdd(key, value);
  }
  async rmSet(key: string, value: string): Promise<boolean> {
    const number = await this.client.sRem(key, value);
    return !!number;
  }
  async getAllFromSet(key: string): Promise<string[]> {
    return await this.client.sMembers(key);
  }
}
