import { JwtPayload, verify } from "jsonwebtoken";
import { ACCESS_TOKEN_SECRET, BadRequestExcption } from "../common";
import { NextFunction, Request, Response } from "express";

export const isAuthGQL = (context: any) => {
  const authorization = context.headers.authorization;
  const token = authorization?.split(" ")[1];
  if (!token) throw new BadRequestExcption("token is requerd");
  context.payload = verify(
    token,
    "ghjgdkfjhgkdfhgkjnbvbvnvvhuiefu",
  ) as JwtPayload;
  return;
};

export const isAuthenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authenticate = req.headers.authorization;
  if (!authenticate) throw new BadRequestExcption("token is request");
  const token = authenticate.split(" ")[1]; //Beare
  if (!token) throw new BadRequestExcption("token is requested");
  req.user = verify(token, ACCESS_TOKEN_SECRET) as JwtPayload;
  next();
};
