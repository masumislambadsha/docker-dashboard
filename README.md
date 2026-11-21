# Docker Management Dashboard

Capstone project (Modules 1–4). Manage Docker containers, volumes and networks from a browser.

- **Frontend:** Next.js (App Router, TypeScript) + Axios, plain CSS
- **Backend:** NestJS + Dockerode, talking to Docker Engine over `/var/run/docker.sock`
- **Run:** Docker Compose

See [PRD.md](PRD.md) for the full spec.

## Run with Docker Compose

```bash
docker compose up --build
```

- Dashboard: http://localhost:3000
- API: http://localhost:5000 (`GET /health`)

> The backend mounts the host Docker socket, which gives it full control of your Docker Engine. Use it locally only.

## Run for development

```bash
# backend (port 5000)
cd backend && npm install && npm run build
DOCKER_SOCKET=/var/run/docker.sock PORT=5000 node dist/main.js

# frontend (port 3000)
cd frontend && npm install && npm run dev
```

On macOS with Docker Desktop, if `/var/run/docker.sock` does not exist, use `DOCKER_SOCKET=$HOME/.docker/run/docker.sock`.
The frontend reads the API address from `NEXT_PUBLIC_API_URL` (default `http://localhost:5000`).

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Backend + Docker Engine status |
| GET | `/containers` | List all containers |
| POST | `/containers/create` | Create and run `{ image, name?, port? }` (pulls the image if missing) |
| POST | `/containers/:id/start` · `/stop` · `/restart` | Container lifecycle |
| DELETE | `/containers/:id?force=true` | Remove a container |
| GET | `/volumes` | List volumes |
| POST | `/volumes/create` | `{ name }` |
| DELETE | `/volumes/:name` | Remove a volume |
| GET | `/networks` | List networks |
| POST | `/networks/create` | `{ name, driver?, subnet?, gateway? }` |
| GET | `/networks/:id` | Inspect (subnet, gateway, connected containers) |
| POST | `/networks/:id/connect` · `/disconnect` | `{ container }` |
| DELETE | `/networks/:id` | Remove a network |

Errors are returned as `{ "error": "message" }`.
