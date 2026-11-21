# PRD: Docker Management Dashboard (Module 56 Capstone)

**Source:** Programming Hero, Next Level Web Dev, lesson 56-10 "Module Recap and Capstone Project Idea". Built from the instructor's on-screen capstone spec (slides and document shown in the video). The instructor's spoken commentary was not captured. The spec document was read in full from the screen, except the `/networks/create` request body, which the video never shows; the user supplied it.

**Spec title:** "Docker Management Dashboard: Capstone Project, Modules 1 to 4"

## 1. Overview
A web-based Docker management dashboard, similar to Docker Desktop, where you manage containers, volumes and networks through a browser interface. It has two parts:
- A **React (Vite) or Next.js frontend** where the user interacts with Docker.
- A **Node.js + Express backend** that talks to the Docker Engine through the Docker API.

## 2. Why this project
It ties together Modules 1-4: how Docker works, managing images and containers, volumes and data, and networking between containers. The result is one real-world application.

## 3. Goals
- Manage containers, volumes and networks from a UI instead of the CLI.
- Show how a backend communicates with Docker Engine via `/var/run/docker.sock`.
- Run the whole app with Docker Compose.

**Non-goals:** auth, multi-host/remote Docker, Kubernetes, image builds *(inferred)*.

## 4. Tech stack
| Layer | Technology |
|---|---|
| Frontend | React + Vite, or Next.js |
| HTTP client | Axios |
| Backend | Node.js + Express |
| Docker communication | Dockerode (npm package) |
| Styling | Tailwind CSS or plain CSS |
| Running the app | Docker Compose |

Dockerode wraps the Docker Engine API and connects over the Docker socket file (`/var/run/docker.sock`). Docker only needs to be running on the host machine.

## 5. Architecture
How the app works (text diagram from the spec):
```
React / Next.js Frontend
   ↓ HTTP Requests (Axios)
Node.js + Express Backend
   ↓ Dockerode
Docker Engine ( /var/run/docker.sock )
```
Detailed view: Frontend (Dashboard, Containers, Volumes, Networks pages, Axios) → HTTP requests → Backend (`server.js` Express app, `routes/containers.js`, `routes/volumes.js`, `routes/networks.js`) → Dockerode calls → Unix socket → Docker Engine (containers run/stop/restart, volumes create/remove, networks bridge/connect, images pull/list).

## 6. Functional requirements
**Container management**
- FR-1 List all containers, running and stopped.
- FR-2 Create and run a new container from an image name.
- FR-3 Start, stop and restart a container.
- FR-4 Remove a container.

**Volume management**
- FR-5 List all volumes.
- FR-6 Create a named volume.
- FR-7 Remove a volume.

**Network management**
- FR-8 List all networks.
- FR-9 Create a new network.
- FR-10 Remove a network.

**Optional: advanced networking**
- FR-11 Connect a running container to an existing network.
- FR-12 Disconnect a container from a network.
- FR-13 Inspect a network: subnet, gateway, connected containers.
- FR-14 Create a network with a custom subnet and gateway.

## 7. API endpoints (suggested)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/containers` | List all containers |
| POST | `/containers/create` | Create and run a new container |
| POST | `/containers/:id/start` | Start a container |
| POST | `/containers/:id/stop` | Stop a container |
| POST | `/containers/:id/restart` | Restart a container |
| DELETE | `/containers/:id` | Remove a container |
| GET | `/volumes` | List all volumes |
| POST | `/volumes/create` | Create a named volume |
| DELETE | `/volumes/:name` | Remove a volume |
| GET | `/networks` | List all networks |
| POST | `/networks/create` | Create a new network |
| DELETE | `/networks/:id` | Remove a network |

**Example request bodies** (suggested format when the frontend sends data to the backend)
- `POST /containers/create`: `{ "image": "nginx", "name": "my-nginx", "port": "8080:80" }`
- `POST /volumes/create`: `{ "name": "my-volume" }`
- `POST /networks/create`: `{ "name": "my-network", "driver": "bridge" }` (confirmed by the user).

## 8. Frontend pages
| Page | Description |
|---|---|
| Dashboard | Overview showing total count of containers, volumes and networks |
| Containers | Table of all containers with status and action buttons (start, stop, restart, remove) |
| Create Container | Form for image name, container name and port mapping |
| Volumes | List of volumes with a form to create a new one |
| Networks | List of networks with a form to create a new one |

## 9. Suggested project structure
```
project-root/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   └── package.json
├── backend/
│   ├── routes/
│   │   ├── containers.js
│   │   ├── volumes.js
│   │   └── networks.js
│   ├── server.js
│   └── package.json
└── docker-compose.yml
```
*(Tree reconstructed from the spec's rendering; the exact branch characters didn't display clearly.)*

## 10. Non-functional requirements
- Runs with a single `docker compose up`.
- Backend needs access to the host Docker socket (mount `/var/run/docker.sock` into the backend container). Note this grants root-equivalent control of the host; local use only.
- Clear error messages for failed Docker operations (e.g. port in use, container name conflict) *(inferred)*.

## 11. Tasks (build order)
1. Set up repo, folders, and `docker-compose.yml` skeleton.
2. Backend: Express app (`server.js`), CORS, JSON parsing.
3. Backend: connect Dockerode to the Docker socket; health check.
4. Backend: container routes (list, create, start, stop, restart, remove).
5. Backend: volume routes (list, create, remove).
6. Backend: network routes (list, create, remove).
7. Frontend: scaffold React + Vite (or Next.js), Tailwind, Axios client.
8. Frontend: Containers page and Create Container form.
9. Frontend: Volumes page and Networks page with create forms.
10. Frontend: Dashboard with counts.
11. Dockerize frontend and backend; wire them in Compose, with the socket mounted.
12. (Optional) Advanced networking: connect, disconnect, inspect, custom subnet/gateway.
13. Test end to end and write the README.

## 12. Success criteria
- Every core feature (FR-1 to FR-10) works from the UI against a real Docker Engine.
- Dashboard counts match `docker ps -a`, `docker volume ls` and `docker network ls`.
- The full app starts with Docker Compose.

## 13. Open questions
- Frontend: Vite or Next.js (the instructor allows either)?
- Include the optional advanced networking features?
- None outstanding on the spec itself.
