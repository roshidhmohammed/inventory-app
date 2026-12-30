import type { ErrorRequestHandler } from "express";
import { AppError } from "../errors/app-error.js";

function isMalformedJson(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "type" in error &&
    error.type === "entity.parse.failed"
  );
}

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  if (isMalformedJson(error)) {
    response.status(400).json({ error: "Malformed JSON request body" });
    return;
  }

  if (error instanceof AppError) {
    response.status(error.statusCode).json({ error: error.message });
    return;
  }

  console.error("Unhandled request error:", error);
  response.status(500).json({ error: "Internal server error" });
};
