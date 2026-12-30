import "dotenv/config";

const port = Number(process.env.PORT ?? 8000);
const databaseUrl = process.env.DATABASE_URL;
const configuredFrontendOrigins = process.env.FRONTEND_URL
  ?.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const defaultFrontendOrigins =
  process.env.NODE_ENV === "production"
    ? ["https://inventory-app-one-flame.vercel.app"]
    : ["http://localhost:5173"];

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535");
}

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required");
}

const frontendOrigins = (configuredFrontendOrigins ?? defaultFrontendOrigins).map((value) => {
  const url = new URL(value);

  if (!["http:", "https:"].includes(url.protocol) || url.origin !== value.replace(/\/$/, "")) {
    throw new Error(`FRONTEND_URL must contain valid origins, received: ${value}`);
  }

  return url.origin;
});

export const env = {
  port,
  databaseUrl,
  frontendOrigins,
};
