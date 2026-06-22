import multer, { memoryStorage } from "multer";

export function multerUplasdFile() {
  return multer({ storage: memoryStorage() });
}
