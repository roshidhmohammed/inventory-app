import { createServer } from "node:http";
import app from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./prisma/client.js";

const server = createServer(app);
let shuttingDown = false;
let databaseClosePromise: Promise<void> | undefined;

server.on("error", (error) => {
  console.error("HTTP server error:", error);
  process.exitCode = 1;
  void closeDatabase().catch((closeError: unknown) => {
    console.error("Failed to close Prisma client:", closeError);
  });
});

function closeDatabase(): Promise<void> {
  databaseClosePromise ??= prisma.close();
  return databaseClosePromise;
}

function shutdown(signal: NodeJS.Signals): void {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  console.log(`${signal} received; closing HTTP server`);

  if (!server.listening) {
    return;
  }

  server.close((error) => {
    if (error) {
      console.error("Failed to close HTTP server:", error);
      process.exitCode = 1;
    }

    void closeDatabase().catch((closeError: unknown) => {
      console.error("Failed to close Prisma client:", closeError);
      process.exitCode = 1;
    });
  });
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);

async function startServer(): Promise<void> {
  await prisma.connect();

  if (shuttingDown) {
    await closeDatabase();
    return;
  }

  server.listen(env.port, () => {
    console.log(`Server listening on port ${env.port}`);
  });
}

void startServer().catch(async (error: unknown) => {
  console.error("Failed to start application:", error);
  process.exitCode = 1;

  try {
    await closeDatabase();
  } catch (closeError) {
    console.error("Failed to close Prisma client:", closeError);
  }
});
