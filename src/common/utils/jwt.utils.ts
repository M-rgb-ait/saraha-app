import jwt from "jsonwebtoken";
import { ACCESS_TOKEN_SECRET } from "../config";
export function generateAccessToken(payload: any) {
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, { expiresIn: "1d" });
}
export function generateRerfreshToken(payload: any) {
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, { expiresIn: "1d" });
}
