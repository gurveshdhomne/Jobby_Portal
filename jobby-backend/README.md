# Jobby Backend

Spring Boot REST API for the Jobby job portal. It provides registration, login, JWT-protected profile access, and the CCBP jobs API proxy.

## Requirements

- Java 21
- MySQL 8 or a compatible MySQL service

## Run locally

1. Create a MySQL database named `authentication_db`.
2. Set the environment variables below in your IDE run configuration or terminal.
3. Run `./mvnw spring-boot:run` (Windows: `mvnw.cmd spring-boot:run`).

Required local environment variables:

- `SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/authentication_db`
- `SPRING_DATASOURCE_USERNAME=root`
- `SPRING_DATASOURCE_PASSWORD=your-local-mysql-password`
- `JWT_SECRET=your-private-base64-key`
- `CORS_ALLOWED_ORIGINS=http://localhost:5173`

Generate a JWT key with `openssl rand -base64 48`. Keep the real key private.

## Deploy on Render with Railway MySQL

1. Create a MySQL database in Railway.
2. Copy the Railway **public** MySQL host, port, database name, username, and password. The private `*.railway.internal` hostname is not reachable from Render.
3. Create a Render Web Service from this repository and select Docker. The included `Dockerfile` builds and runs the app with Java 21.
4. Add these Render environment variables:
   - `SPRING_DATASOURCE_URL`: `jdbc:mysql://PUBLIC_HOST:PUBLIC_PORT/DATABASE?sslMode=REQUIRED&allowPublicKeyRetrieval=true&serverTimezone=UTC` (replace the placeholders with Railway's public connection details).
   - `SPRING_DATASOURCE_USERNAME`: Railway MySQL username.
   - `SPRING_DATASOURCE_PASSWORD`: Railway MySQL password.
   - `JWT_SECRET`: a newly generated private Base64 key from `openssl rand -base64 48`.
   - `CORS_ALLOWED_ORIGINS`: your exact Vercel URL, for example `https://your-jobby-app.vercel.app` (no trailing slash). Include additional custom domains separated by commas if needed.
5. Deploy and check `https://YOUR-RENDER-SERVICE.onrender.com/health`. It should return `status: UP`.
6. In Vercel, set `VITE_API_URL` to the Render service URL, without a trailing slash, and redeploy the frontend.

Do not commit real `.env` files, database credentials, or JWT secrets. Do not use Railway's private hostname for a service hosted outside Railway.
