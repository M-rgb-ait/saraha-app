import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { ICloudProvider } from "../cloud.interface";
import {
  S3_ACCESS_HEY_ID,
  S3_BUCKET_NAME,
  S3_REGION,
  S3_SECRET_ACCESS_KEY,
} from "../../config";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { Upload } from "@aws-sdk/lib-storage";

interface S3Config {
  region: string;
  credentials: {
    accessKeyId: string;
    secretAccessKey: string;
  };
}

export class S3CloudProvider implements ICloudProvider {
  private readonly client: S3Client;

  constructor() {
    this.client = new S3Client({
      region: S3_REGION,
      credentials: {
        accessKeyId: S3_ACCESS_HEY_ID,
        secretAccessKey: S3_SECRET_ACCESS_KEY,
      },
    });
  }
  async deleteFile(key: string): Promise<void> {
    let commant = new DeleteObjectCommand({
      Key: key,
      Bucket: S3_BUCKET_NAME,
    });
    await this.client.send(commant);
  }
  async getFile(key: string): Promise<NodeJS.ReadableStream | undefined> {
    let commant = new GetObjectCommand({
      Key: key,
      Bucket: S3_BUCKET_NAME,
    });
    const { Body } = await this.client.send(commant);
    return Body as NodeJS.ReadableStream;
  }
  async uploedFilev1(file: Express.Multer.File, path: string): Promise<string> {
    let command = new PutObjectCommand({
      Bucket: S3_BUCKET_NAME,
      Key: `socail-app-c45-g3/${path}/${Date.now}_${file.originalname}`,
      ACL: "private",
      ContentType: file.mimetype,
    });
    await this.client.send(command);
    return command.input.Key as string;
  }
  async uploedFilev2(file: Express.Multer.File, path: string): Promise<string> {
    let command = new PutObjectCommand({
      Bucket: S3_BUCKET_NAME,
      Key: `socail-app-c45-g3/${path}/${Date.now}_${file.originalname}`,
      ACL: "private",
      ContentType: file.mimetype,
    });
    return await getSignedUrl(this.client, command, {
      expiresIn: 5 * 60,
    });
  }
  async uploedFile(file: Express.Multer.File, path: string): Promise<string> {
    let upload = new Upload({
      client: this.client,
      params: {
        Bucket: S3_BUCKET_NAME,
        Key: `socail-app-c45-g3/${path}/${Date.now}_${file.originalname}`,
        ACL: "private",
        ContentType: file.mimetype,
        Body: file.buffer,
      },
    });
    const { Key } = await upload.done();
    return Key as string;
  }
}
