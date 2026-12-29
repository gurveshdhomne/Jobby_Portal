# Jobby Frontend

React + Vite frontend for the Jobby job portal.

## Run locally

1. Install Node.js 20.19+ or 22.12+.
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and keep `VITE_API_URL=http://localhost:8080`.
4. Start the app: `npm run dev`

The Spring Boot backend must be running locally on port 8080.

## Production deployment (Vercel)

1. Push this folder to a GitHub repository named `jobby-frontend`.
2. Import that repository in Vercel.
3. Set the framework preset to **Vite**. The root directory is the repository root.
4. Build command: `npm run build`; output directory: `dist`.
5. Add the environment variable `VITE_API_URL` with the public HTTPS URL of the deployed Spring Boot backend, for example `https://your-backend.onrender.com` (no trailing slash).
6. Deploy. Add the final Vercel domain to the backend's `CORS_ALLOWED_ORIGINS` environment variable.

`VITE_API_URL` is a public frontend setting, not a secret. Never put passwords, database credentials, or JWT signing keys in a `VITE_` variable.
