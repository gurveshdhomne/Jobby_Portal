# Jobby

Jobby is a job search website. Visitors can browse the home page and job listings without signing in. Users can create an account, log in, filter jobs by employment type and minimum salary, search by title, and open a job to see its details and similar roles.

## Tech stack

- **Frontend:** React, Vite, React Router, Bootstrap, js-cookie, react-icons
- **Backend:** Spring Boot, Spring Security, JWT authentication, Spring Data JPA
- **Database:** MySQL (TiDB is also compatible)
- **Job data:** Fetched from the CCBP jobs API through the backend

## Project structure

```
Jobby-app/
├── jobby-frontend/   React app (Vite)
└── jobby-backend/    Spring Boot API
```

## Running locally

You need Node.js 18+, Java 17+, and MySQL running on port 3306.

### 1. Database

Create a database named `authentication_db`:

```sql
CREATE DATABASE authentication_db;
```

Tables are created automatically on first run.

### 2. Backend

```bash
cd jobby-backend
export JWT_SECRET=replace-with-a-long-random-string-of-at-least-32-characters
export SPRING_DATASOURCE_PASSWORD=your_mysql_password
./mvnw spring-boot:run
```

On Windows PowerShell, use `$env:JWT_SECRET="..."` and `.\mvnw.cmd spring-boot:run`.

The API runs at `http://localhost:8080`. Check it with `http://localhost:8080/health`.

### 3. Frontend

```bash
cd jobby-frontend
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`.

## Environment variables

### Backend

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `JWT_SECRET` | Yes | none | Signs login tokens |
| `JWT_EXPIRATION` | No | `86400000` (24 hours) | Token lifetime in milliseconds |
| `SPRING_DATASOURCE_URL` | No | `jdbc:mysql://localhost:3306/authentication_db` | Database connection |
| `SPRING_DATASOURCE_USERNAME` | No | `root` | Database user |
| `SPRING_DATASOURCE_PASSWORD` | Yes | none | Database password |
| `CORS_ALLOWED_ORIGINS` | No | `http://localhost:5173` | Comma-separated list of frontend URLs allowed to call the API |
| `PORT` | No | `8080` | Server port |

### Frontend

| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_URL` | `http://localhost:8080` | Base URL of the backend API |

Never commit real values for these. Use `.env.example` as the template.

## API endpoints

| Method | Path | Access | Description |
|---|---|---|---|
| POST | `/register` | Public | Create an account |
| POST | `/login` | Public | Log in and receive a token |
| GET | `/health` | Public | Check that the server is running |
| GET | `/me` | Logged in | Get the current user's profile |
| GET | `/api/ccbp/jobs` | Public | List jobs (supports `search`, `employment_type`, `minimum_package`) |
| GET | `/api/ccbp/jobs/{id}` | Public | Get job details |

## Pages

| Path | Access |
|---|---|
| `/` | Public (home) |
| `/jobs` | Public |
| `/jobs/:id` | Public |
| `/login` | Public |
| `/register` | Public |

The navigation bar shows **Login** and **Sign Up** to guests, and **Logout** to signed-in users.

## Deployment

- **Frontend (Vercel):** Set the Root Directory to `jobby-frontend`. Set `VITE_API_URL` to your backend URL. `vercel.json` rewrites all routes to `index.html` so direct links work.
- **Backend (Render):** `render.yaml` and `Dockerfile` are included. Set `JWT_SECRET`, the database variables, and `CORS_ALLOWED_ORIGINS` to your frontend URL.

## Notes

- Job listings come from an external API. If the CCBP service is unavailable, the Jobs page shows an error with a retry button.
- The backend has a fallback password for the database in `application.properties`. Remove it before making the repo public.
