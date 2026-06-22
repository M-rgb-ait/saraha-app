export interface ICloudProvider {
  uploedFile(file: Express.Multer.File, path: string): Promise<string>; //{ url: string; key: string }
  deleteFile(key: string): Promise<void>;
  getFile(key: string): Promise<NodeJS.ReadableStream | undefined>;
}
