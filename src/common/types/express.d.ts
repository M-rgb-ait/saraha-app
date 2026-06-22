import { JwtPayload } from "jsonwebtoken";
import { IUser } from "../interfaces/user.interface";

// declare module "express" {
declare module "express-serve-static-core" {
  //re-open
  interface Request {
    // user?: IUser;
    user: JwtPayload;
  }
}
