# Dockyard: Docker Management Dashboard

A web dashboard to manage Docker containers, volumes and networks from a browser. Capstone project (Modules 1–4).

- **Frontend:** Next.js 16 (App Router, TypeScript), Axios, plain CSS
- **Backend:** NestJS + Dockerode, talking to the Docker Engine over its socket
- **Run:** Docker Compose

The full spec is in [PRD.md](PRD.md). The design system is in [DESIGN.md](DESIGN.md).

## Features

- **Overview:** resource counts, containers that need attention, recently created containers.
- **Containers:** list with search and state filter; create (pulls the image if missing), start, stop, restart, remove (with a confirm dialog).
- **Volumes:** list, create, remove.
- **Networks:** list, create (optional subnet and gateway), inspect connected containers, connect and disconnect containers, remove.
- Container state is shown as a signal flag plus a text label. Red is used only for an exit code other than 0 or 143 (143 is a normal `docker stop`).
- Light and dark themes, keyboard accessible, responsive down to phone width.

## Requirements

Docker Desktop (or Docker Engine) with Docker Compose. Nothing else is needed to run the stack.

## Quick start

```bash
git clone https://github.com/masumislambadsha/docker-dashboard.git
cd docker-dashboard
docker compose up --build
```

| Service | URL |
|---|---|
| Dashboard | http://localhost:3000 |
| API | http://localhost:5000 (`GET /health` for status) |

Stop it with `docker compose down`. Start it again with `docker compose up -d`.

## Why this runs locally and is not hosted

The backend reads and controls whichever Docker Engine it is mounted on (`/var/run/docker.sock`). A hosted copy would show and control the **server's** Docker, not each visitor's, and anyone with the URL would get full control of that machine. The app has no login, so it is meant to run on your own computer. Each person runs their own copy.

## Run for development

```bash
# backend (port 5000)
cd backend && npm install && npm run build
DOCKER_SOCKET=/var/run/docker.sock PORT=5000 node dist/main.js

# frontend (port 3000), in a second terminal
cd frontend && npm install && npm run dev
```

The frontend reads the API address from `NEXT_PUBLIC_API_URL` (default `http://localhost:5000`).

## Troubleshooting

- **"Cannot connect to the Docker daemon" or an error banner in the UI:** Docker is not running. Start Docker Desktop, then reload.
- **macOS, no `/var/run/docker.sock` when running outside Compose:** use `DOCKER_SOCKET=$HOME/.docker/run/docker.sock`.
- **Port 3000 or 5000 already in use:** stop the other process, or change the published ports in `docker-compose.yml`.
- **`npm ci` fails with ECONNRESET during the build:** a network blip. Run `docker compose up --build` again; the Dockerfiles already retry.

## Project structure

```
backend/    NestJS API (containers, volumes, networks, Docker service)
frontend/   Next.js app (pages, components, API client)
docker-compose.yml
PRD.md      product requirements from the course spec
DESIGN.md   design system (palette, type, rules)
```

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Backend and Docker Engine status |
| GET | `/containers` | List all containers |
| POST | `/containers/create` | Create and run `{ image, name?, port? }`; `port` is `"host:container"`, e.g. `"8080:80"` |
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

## Security note

The backend mounts the host Docker socket, which gives it full control of your Docker Engine. Run it only on a machine you trust, and do not expose ports 3000 or 5000 to the internet.
