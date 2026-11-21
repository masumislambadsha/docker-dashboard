---
version: 1
slug: "frontend-src-app-layout-tsx"
primary_target: "frontend/src/app/layout.tsx"
related_targets: ["frontend/src/app/page.tsx","frontend/src/app/containers/page.tsx","frontend/src/app/volumes/page.tsx","frontend/src/app/networks/page.tsx"]
---

# Surface brief: Dockyard operator UI (all routes)

Visitor mode: Operate. A developer or course learner on their own machine, mid-task: see what Docker is running, act on it, tidy up.
Routes: Overview, Containers, New container, Volumes, Networks (with inspector drawer).
Job: read state at a glance, act safely (start, stop, restart, remove), create resources, never be unsure whether an action worked.
Constraints: PRODUCT.md (web, local-only, PRD scope, WCAG AA, NestJS + Next.js, Axios, plain CSS). Standard controls only. Never claim why a container exited.
Decision notes: the user answered "idk" when offered four directions, so the roll's assigned direction (Signal Flags) was taken. The user later disliked the navy/blue/yellow colour and chose "Graphite + green" as the palette; structure, flags and rules are unchanged. Declined challengers kept: one accent owns attention states; the header names the span in view.

## Direction contract

THESIS: A working harbour office, not a dashboard of cards: state is flown as signal flags on a committed graphite shell, one green means "live" and exactly one red means "look at this". Refuses the default sidebar-plus-rounded-cards-plus-blue-accent arrangement and the big-number stat tiles.

OWN-WORLD: Graphite #1b1f24 rail and page band (committed shell, lifted to #262c34 in dark), cool-grey work area (#f5f6f7 light, #0e1114 dark), one green signal (#2dd4a0 on the shell and as the Running flag; #0f7a5a as the in-page action colour in light, #2dd4a0 in dark), and signal red (#b42330 light, #ff6b75 dark) only for attention and destruction. Barlow for UI, Barlow Semi Condensed for table headers and legends, JetBrains Mono only for ids, ports and times. Flags are authored inline SVG, 24x16, one stroke weight: green = running, slate with white saltire = exited, slate with white centre square = created, quartered amber and graphite = paused, red with amber cross = restarting, with a text label beside every flag. A three-segment stripe (green, slate, white) closes the page band; it never contains red.

STORY: The visitor knows within a second what is running and what needs attention, trusts every action because it confirms what it did, and recognises a finished, carefully drawn piece of work.

FIRST VIEWPORT: Containers at 1440x900. 232px graphite rail left (logo, four nav items with counts, engine status at the foot). Right: graphite band across the top with the page title Containers at left and the running header "4 containers, 1 running" under it, the three-segment stripe along its lower edge; below it the table card with a search box and All/Running/Stopped filter, then Container, Status (flag plus label), Ports, Created, Actions as icon buttons, a flag legend in the footer. New container is the one primary button, green on the band. The only red on screen is the container that exited with a code other than 0 or 143.

FORM: Signal Flags (own grounded direction), candidate 4 of my ordered list, assigned by the roll; palette later changed to graphite and green by the user's choice. seed: 37de88ef9f5a4de7

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
