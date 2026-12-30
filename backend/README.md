# Inventory App Backend

## Technologies used

- **Node.js** — JavaScript runtime
- **TypeScript** — statically typed application code
- **Express 5** — HTTP server and API routing
- **Prisma 8** — PostgreSQL data contract, queries, and migrations
- **PostgreSQL** — relational database
- **Zod** — request input validation
- **CORS** — cross-origin access for the frontend
- **dotenv** — local environment variable loading

## Prerequisites

- Node.js version greater than 24
- npm version greater than 11
- A PostgreSQL database

## Set up and run locally

1. Open a terminal in the `backend` directory.

2. Create a `.env` file and configure the required values:

   ```env
   PORT=8000
   DATABASE_URL=postgresql://username:password@host:5432/database
   FRONTEND_URL=http://localhost:5173
   ```

   Production CORS allows `https://inventory-app-one-flame.vercel.app` by default. To override it or allow additional origins (for example, preview deployments), set `FRONTEND_URL` in the hosting platform to the exact origin or a comma-separated list of origins.

3. Install dependencies:

   ```bash
   npm install
   ```

4. Generate the Prisma contract and apply migrations:

   ```bash
   npm run prisma:emit
   npm run prisma:migrate
   ```

5. Start the backend:

   ```bash
   npm run dev
   ```

The backend will run at `http://localhost:8000` by default.