# Inventory App Backend

## Prerequisites

- Node.js
- npm
- A PostgreSQL database

## Set up and run locally

1. Open a terminal in the `backend` directory.

2. Create a `.env` file and configure the required values:

   ```env
   PORT=8000
   DATABASE_URL=postgresql://username:password@host:5432/database
   FRONTEND_URL=http://localhost:5173
   ```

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