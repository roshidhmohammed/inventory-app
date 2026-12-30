import type { NextFunction, Request, Response } from "express";
import type { HealthResponse } from "../schemas/health.schema.js";

export function getHealth(
  _request: Request,
  response: Response<HealthResponse>,
  next: NextFunction,
): void {
  try {
    response.json({ status: "ok" });
  } catch (error) {
    next(error);
  }
}
