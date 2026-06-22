import { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";
import { BadRequestExcption } from "../common";

export const isValid = (schema: ZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const result = await schema.safeParseAsync(req.body);
    if (result.success == false) {
      const errMessage = result.error.issues.map((issue) => ({
        path: issue.path[0] as string,
        message: issue.message,
      }));
      throw new BadRequestExcption("validation error", errMessage);
    }
    next();
  };
};
export const isValidGQL = async (schema: ZodObject, args: unknown) => {
  const result = await schema.safeParseAsync(args);
  if (!result.success) {
    const errMessage = result.error.issues.map((issue) => ({
      path: issue.path[0] as string,
      message: issue.message,
    }));
    throw new BadRequestExcption("validation error", errMessage);
  }
  return;
};
