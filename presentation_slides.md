# TrafficOS — Presentation Slide Guide

---

## Slide 1 — Title Slide

**Title:** TrafficOS — Urban Traffic Management System
**Subtitle:** Mini Project — Web Services & GraphQL
**Content:**
- Your name(s)
- Academic year / module name
- Date

---

## Slide 2 — Problem Statement

**Title:** The Problem
**Content:**
- Modern cities face growing traffic congestion, incidents, and communication gaps
- Traffic operators need a centralized, real-time system to monitor the city
- Traditional solutions are slow, siloed, and not reactive

**Visual idea:** A chaotic city traffic image or icon grid

---

## Slide 3 — Our Solution

**Title:** TrafficOS — What We Built
**Content:**
- A full-stack urban traffic management platform
- Real-time monitoring of vehicles, zones, and incidents
- Instant notifications pushed to operators via WebSockets
- Role-based access: Admin vs Operator

**Visual idea:** A screenshot of the dashboard home page

---

## Slide 4 — Architecture Overview

**Title:** Microservices Architecture
**Content:**
- 6 independent NestJS backend services
- Apollo Federation GraphQL Gateway as the single entry point
- PostgreSQL database shared via Prisma ORM
- Vue 3 frontend connecting via REST (auth) and GraphQL (data)

**Visual idea:** The architecture diagram from `uml_diagrams.md` (the mermaid graph)

---

## Slide 5 — Tech Stack

**Title:** Technologies Used
**Content (table format):**

| Layer | Technology |
|-------|------------|
| Backend | NestJS + TypeScript |
| API Style | GraphQL (Apollo Federation) + REST |
| Database | PostgreSQL + Prisma ORM |
| Auth | JWT + bcrypt |
| Real-time | Socket.io (WebSockets) |
| Frontend | Vue 3 + Pinia + Apollo Client |
| Monorepo | Nx Workspace |
| DevOps | Docker Compose |

---

## Slide 6 — Data Model

**Title:** Domain Model (UML Class Diagram)
**Content:**
- Show the class diagram from `uml_diagrams.md`
- Highlight the 5 main entities: User, Vehicle, TrafficZone, Incident, Notification
- Mention the enums: Role, CongestionLevel, IncidentType, IncidentStatus

---

## Slide 7 — Service Deep Dive: Auth

**Title:** Auth Service — Security Layer
**Content:**
- REST API (POST /register, POST /login)
- Passwords hashed with bcrypt (10 rounds)
- JWT token issued on login containing `{ sub, email, role }`
- Role is decoded on the frontend to control UI access
- Swagger documentation available at `/api/docs`

---

## Slide 8 — Service Deep Dive: GraphQL Federation

**Title:** API Gateway — Apollo Federation
**Content:**
- 4 GraphQL subgraphs federated into one unified schema
- Frontend only needs ONE endpoint: `localhost:4000/graphql`
- Each subgraph is independently deployable
- The gateway stitches schemas automatically

**Visual idea:** Simple diagram showing 4 subgraphs → Gateway → Frontend

---

## Slide 9 — Real-time Notifications

**Title:** Real-time Notifications — Socket.io
**Content:**
- When an incident is reported → a broadcast alert fires automatically
- WebSocket connection established on login
- All connected operators receive the alert instantly (no page refresh)
- Bell icon in the UI shows unread count in real time

**Visual idea:** Sequence diagram from `uml_diagrams.md`

---

## Slide 10 — Role-Based Access Control

**Title:** ADMIN vs OPERATOR Roles
**Content:**
- Role is encoded in the JWT at login
- Frontend decodes JWT on the client side (no extra API call)
- OPERATOR: can report incidents, update status, view all data
- ADMIN: additionally can delete incidents and manage users
- Role badge shown in the sidebar for clarity

---

## Slide 11 — Live Demo

**Title:** Live Demonstration
**Content (what to show):**
1. Register an account → login
2. Create a vehicle
3. Create a traffic zone → slide density to "High"
4. Report an incident → watch the bell 🔔 animate
5. Update incident status → watch notification fire again
6. Show GraphQL Playground → run a `GetIncidents` query

**Tip:** Have the app running before the presentation starts!

---

## Slide 12 — Challenges & Solutions

**Title:** Technical Challenges
**Content:**
- **Prisma v7 breaking change**: Removed native query engine — solved by implementing `@prisma/adapter-pg` driver adapter
- **CORS errors**: Configured `enableCors()` on all NestJS services
- **WebSocket room matching**: JWT sub (UUID) vs email mismatch — solved by decoding JWT on the client
- **Nx monorepo**: Managing 7 parallel services with shared dependencies

---

## Slide 13 — What We Would Add (Bonus)

**Title:** Future Improvements
**Content:**
- Interactive map (Leaflet.js) to visualize vehicle positions and incident locations geographically
- Unit & e2e tests (Jest, Cypress)
- CI/CD pipeline (GitHub Actions)
- Mobile app (React Native)
- AI-based congestion prediction

---

## Slide 14 — Conclusion

**Title:** Conclusion
**Content:**
- We built a complete, production-grade microservices system from scratch
- All project requirements were met: Auth, Vehicles, Traffic, Incidents, Notifications
- Bonus features: Docker, WebSockets, Vue 3 Dashboard, Role-based access
- The architecture is scalable and follows modern best practices (DDD, Federation, JWT)

**Closing line:** *"TrafficOS is ready to manage the heartbeat of a smart city."*

---

## Slide 15 — Q&A

**Title:** Questions?
**Content:**
- Thank you!
- GitHub: `<your-repo-link>`
- Demo URL: `http://localhost:4200`
