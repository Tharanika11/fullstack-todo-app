# Todo Task App

A full-stack to-do task web application built with **React (TypeScript)** on the frontend, **Node.js + Express (TypeScript)** on the backend, and **PostgreSQL** as the database. All three components run in Docker containers.

---

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS |
| Backend  | Node.js, Express 5, TypeScript, Prisma ORM |
| Database | PostgreSQL 15                        |

---

## Project Structure

```
.
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── src/
│   │   ├── app.ts
│   │   ├── prisma.ts
│   │   ├── controllers/
│   │   │   └── taskController.ts
│   │   └── routes/
│   │       └── taskRoutes.ts
│   ├── tests/
│   │   ├── task.test.ts
│   │   └── setup.ts
│   └── package.json
└── frontend/
    ├── Dockerfile
    ├── src/
    │   ├── App.tsx
    │   ├── components/
    │   │   ├── TaskForm.tsx
    │   │   ├── TaskList.tsx
    │   │   └── TaskCard.tsx
    │   ├── services/
    │   │   └── api.ts
    │   └── types/
    │       └── task.ts
    └── package.json
```

---

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) (with Docker Compose)
- A Linux or macOS environment with Bash

> No other tools (Node.js, npm, etc.) need to be installed locally. All build steps run inside Docker containers.

---

## Running the Application

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd <repository-folder>
```

### 2. Start all containers

```bash
docker-compose up --build
```

This command will:
- Build the **backend** Docker image (installs dependencies, generates Prisma client, compiles TypeScript)
- Build the **frontend** Docker image (installs dependencies, starts Vite dev server)
- Start the **PostgreSQL** database and wait until it is healthy before starting the backend
- Run Prisma database migrations automatically on backend startup

### 3. Open the app

Once all containers are running, open your browser and go to:

```
http://localhost:5173
```

The backend API is available at:

```
http://localhost:4000/tasks
```

---

## Stopping the Application

```bash
docker-compose down
```

To also remove the database volume (wipes all stored data):

```bash
docker-compose down -v
```

---

## API Endpoints

| Method  | Endpoint                    | Description                          |
|---------|-----------------------------|--------------------------------------|
| GET     | `/tasks`                    | Returns the 5 most recent incomplete tasks |
| POST    | `/tasks`                    | Creates a new task                   |
| PATCH   | `/tasks/:id/complete`       | Marks a task as completed            |

### POST `/tasks` — Request Body

```json
{
  "title": "Buy books",
  "description": "Buy books for the next school year"
}
```

---

## Database Schema

The `task` table is managed via Prisma and has the following structure:

| Column        | Type      | Description                              |
|---------------|-----------|------------------------------------------|
| `id`          | UUID      | Primary key, auto-generated              |
| `title`       | String    | Task title (required)                    |
| `description` | String?   | Optional task description                |
| `completed`   | Boolean   | Defaults to `false`                      |
| `createdAt`   | DateTime  | Timestamp set automatically on creation  |

---

## Environment Variables

The backend reads the following environment variables (set automatically by `docker-compose.yml`):

| Variable        | Description               | Default value (Docker)                  |
|-----------------|---------------------------|-----------------------------------------|
| `DATABASE_URL`  | PostgreSQL connection URL | `postgresql://admin:admin@db:5432/todo` |
| `PORT`          | Port the API listens on   | `4000`                                  |
| `FRONTEND_URL`  | Allowed CORS origin       | `http://localhost:5173`                 |

For local development outside Docker, create a `backend/.env` file:

```env
DATABASE_URL="postgresql://admin:admin@localhost:5432/todo"
PORT=4000
FRONTEND_URL=http://localhost:5173
```

---

## Running Tests

Tests are located in the `backend/tests/` directory and use Jest with mocked Prisma.

```bash
cd backend
npm install
npm test
```

To run with a coverage report:

```bash
npm run test -- --coverage
```

---

## Local Development (without Docker)

If you prefer to run services individually:

### Database

Start only the database container:

```bash
docker-compose up db
```

### Backend

```bash
cd backend
npm install
npx prisma migrate dev
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend dev server will be available at `http://localhost:5173`.

---

## Troubleshooting

**Backend fails to connect to the database on first start**

A healthcheck is configured on the `db` service so the backend waits until PostgreSQL is fully ready before starting. If you still encounter connection issues, restart the backend container:

```bash
docker-compose restart backend
```

**Port already in use**

Make sure ports `5173`, `4000`, and `5432` are not being used by other processes before running `docker-compose up`.