import type { RequestHandler } from "express";
import type { ParamsDictionary } from "express-serve-static-core";

export function asyncHandler<
  P = ParamsDictionary,
  ResBody = unknown,
  ReqBody = unknown,
  ReqQuery = unknown,
  LocalsObj extends Record<string, unknown> = Record<string, unknown>,
>(
  handler: RequestHandler<P, ResBody, ReqBody, ReqQuery, LocalsObj>,
): RequestHandler<P, ResBody, ReqBody, ReqQuery, LocalsObj> {
  return async (request, response, next) => {
    try {
      await handler(request, response, next);
    } catch (error) {
      next(error);
    }
  };
}
