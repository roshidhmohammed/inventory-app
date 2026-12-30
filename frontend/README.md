# Inventory App Frontend

## Prerequisites

- Node.js version greater than 24
- npm version greater than 11

## Technologies

- React and TypeScript - Frontend Framework
- Vite - Build Tool
- Tailwind CSS - CSS Framework
- React Router - Navigation for single page application.
- React Hook Form and Zod - Client Side Validation
- Axios - For API request
- React Toastify - Success or Failed Message Alert Box or Toaster

## Set up and run locally

1. Clone or download the GitHub repository and open a terminal in the `frontend` directory.
2. Create a `.env` file in the `frontend` directory and set the API base URL:

   ```env
   VITE_API_URL=http://localhost:8000/api
   ```

   Make sure the backend is running at this URL.

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed in the terminal (typically `http://localhost:5173`).