import "dotenv/config";

const port = Number(process.env.PORT);
const databaseUrl = process.env.DATABASE_URL;
const frontendOrigin = process.env.FRONTEND_URL ?? "http://localhost:5173";

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535");
}

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required");
}

export const env = {
  port,
  databaseUrl,
  frontendOrigin,
};
