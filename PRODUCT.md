# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two overlapping audiences, confirmed by the user:
- **Developers on their own machine** who want to see what Docker is running and start, stop or tidy containers, volumes and networks without remembering CLI flags.
- **Course learners and portfolio reviewers.** The project is the Module 56 capstone of the Programming Hero Next Level Web Development course, built and demoed by a student, then shown to reviewers and employers.

## Product Purpose

A browser-based management dashboard for a local Docker Engine ("Dockyard"). It lists, creates, starts, stops, restarts and removes containers; lists, creates and removes volumes; and lists, creates, inspects and removes networks, including connecting and disconnecting containers and setting a custom subnet and gateway. Success: every core action works from the UI against a real Docker Engine, the whole app starts with one `docker compose up`, and it reads as a credible, finished piece of work.

## Positioning

A teaching and portfolio project. It demonstrates Docker networking, volumes and Compose, plus a NestJS + Next.js stack, in a small, working, self-hosted tool. Scope follows the course PRD, not a general Docker platform.

## Operating Context

- Runs on the user's own machine as two containers (NestJS API on port 5000, Next.js frontend on port 3000) under Docker Compose.
- The backend mounts the host Docker socket (`/var/run/docker.sock`) and controls the host's real Docker Engine through Dockerode.
- Users keep it open next to a terminal and their editor; state changes when containers are started or stopped outside the app, so the UI polls.

## Capabilities and Constraints

- Containers: list (all states), create and run from an image name with optional name and port mapping (image is pulled if missing), start, stop, restart, remove.
- Volumes: list, create, remove.
- Networks: list, create (bridge, optional custom subnet and gateway), inspect, connect and disconnect a container, remove. System networks (bridge, host, none) cannot be removed.
- Constraints (chosen by Claude on the user's behalf, because the user delegated the pick; revisit if wrong):
  - Local-only tool with no authentication. It holds root-equivalent control of the host's Docker, so it must not be presented as safe to expose to the internet.
  - Keep the course PRD scope: containers, volumes, networks and the optional advanced networking. No new feature areas without a decision.
- Stack is fixed by the existing codebase: NestJS backend, Next.js (App Router) frontend, Axios, plain CSS.

## Brand Commitments

- Current product name is "Dockyard", with a whale-in-a-square logo mark. This is the current working name, not a user-stated binding commitment.

## Evidence on Hand

- `PRD.md` at the project root: the spec transcribed from the instructor's capstone video.
- A working, tested application: every API endpoint was exercised against a real Docker Engine.
- No users, testimonials, metrics, screenshots from real users or brand assets exist. Future work must not invent any.

## Product Principles

1. **Truthful state.** What the UI shows must match what Docker reports; never imply an action succeeded before it did.
2. **Safe by default.** Destructive actions (remove container, volume, network) are confirmed and say what will be lost.
3. **Scoped to the spec.** Do the PRD's features well rather than adding Docker features it doesn't ask for.
4. **Readable at a glance.** A person with a terminal open should see what is running, what is stopped and what needs attention in one look.
5. **Demo-ready.** Empty, loading and error states are designed, because reviewers will see them.

## Accessibility & Inclusion

- Target WCAG AA (chosen by Claude on the user's behalf): keyboard-operable controls, visible focus, sufficient contrast in light and dark themes, reduced motion respected, status never conveyed by colour alone.
