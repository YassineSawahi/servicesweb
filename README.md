# 🚦 TrafficOS — Urban Traffic Management System

> A full-stack microservices platform for real-time urban traffic monitoring and incident management, built with NestJS, GraphQL (Apollo Federation), Vue 3, and PostgreSQL.

---

## 📋 Table of Contents

- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Services](#services)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [Roles & Permissions](#roles--permissions)

---

## Architecture

The system is built as an **Nx Monorepo** containing 6 independent backend microservices and one Vue 3 frontend. All GraphQL subgraphs are federated through an **Apollo Federation Gateway**.

```
┌─────────────────────────────────────────────────┐
│              Vue 3 Dashboard (:4200)            │
│          (Apollo Client + Socket.io)            │
└───────────────────┬─────────────────────────────┘
                    │ REST          │ GraphQL      │ WebSocket
                    ▼              ▼              ▼
         ┌──────────────┐  ┌───────────────┐  ┌────────────────────┐
         │ Auth Service │  │  API Gateway  │  │ Notification Svc   │
         │   REST :3000 │  │  GraphQL :4000│  │  WS :3004          │
         └──────────────┘  └──────┬────────┘  └────────────────────┘
                                  │ Apollo Federation
                    ┌─────────────┼─────────────┐
                    ▼             ▼             ▼
           ┌──────────────┐ ┌──────────┐ ┌──────────────┐
           │ Vehicle Svc  │ │Traffic   │ │ Incident Svc │
           │  GQL :3001   │ │Svc :3002 │ │  GQL :3003   │
           └──────────────┘ └──────────┘ └──────────────┘
                    └─────────────┴─────────────┘
                                  │
                         ┌────────────────┐
                         │  PostgreSQL DB │
                         │  (Docker :5432)│
                         └────────────────┘
```

---

## Tech Stack

| Layer       | Technology                              |
|-------------|-----------------------------------------|
| Backend     | NestJS, TypeScript                      |
| API         | GraphQL (Apollo Federation v2), REST    |
| ORM         | Prisma 7 + `@prisma/adapter-pg`         |
| Database    | PostgreSQL (via Docker)                 |
| Auth        | JWT, `bcrypt`, Passport.js              |
| Real-time   | Socket.io (WebSockets)                  |
| Frontend    | Vue 3, Pinia, Apollo Client             |
| Monorepo    | Nx Workspace                            |
| Validation  | `class-validator`, `class-transformer`  |

---

## Services

| Service              | Port | Protocol         | Responsibility                          |
|----------------------|------|------------------|-----------------------------------------|
| Auth Service         | 3000 | REST             | Registration, login, JWT issuance       |
| Vehicle Service      | 3001 | GraphQL Subgraph | Vehicle CRUD, GPS position history      |
| Traffic Service      | 3002 | GraphQL Subgraph | Traffic zones, density, congestion      |
| Incident Service     | 3003 | GraphQL Subgraph | Incident lifecycle management           |
| Notification Service | 3004 | GraphQL + WS     | Alerts persistence + real-time push     |
| API Gateway          | 4000 | GraphQL          | Federated supergraph, auth passthrough  |
| Dashboard            | 4200 | HTTP (Vite)      | Vue 3 frontend SPA                      |

---

## Getting Started

### Prerequisites
- Node.js >= 18, Docker Desktop, npm >= 9

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd urban-traffic-system
npm install
```

### 2. Configure Environment
Create a `.env` file in the root:
```env
DATABASE_URL="postgresql://traffic_user:traffic_pass@localhost:5432/trafficdb"
JWT_SECRET="your-super-secret-key"
```

### 3. Start the Database
```bash
docker-compose up -d
```

### 4. Push the Database Schema
```bash
npx prisma db push
```

### 5. Start All Services
```bash
npx nx run-many --target=serve --all --parallel=7 --skip-nx-cache
```

### 6. Access the Application

| URL | Description |
|-----|-------------|
| http://localhost:4200 | Frontend Dashboard |
| http://localhost:4000/graphql | GraphQL Playground |
| http://localhost:3000/api/docs | Swagger UI (Auth) |

---

## API Reference

### Auth Service (REST)

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | `{ email, password }` | Register new user |
| POST | `/api/auth/login` | `{ email, password }` | Login, returns JWT |

### GraphQL (via Gateway at :4000)
See `graphql-queries.txt` for a complete set of example queries.

---

## Roles & Permissions

| Action | OPERATOR | ADMIN |
|--------|----------|-------|
| View dashboard | ✅ | ✅ |
| Register vehicles | ✅ | ✅ |
| Report incidents | ✅ | ✅ |
| Update incident status | ✅ | ✅ |
| Delete incidents | ❌ | ✅ |
| Manage users / roles | ❌ | ✅ |

> Role is set at registration (default: `OPERATOR`). Use Prisma Studio (`npx prisma studio`) to promote a user to `ADMIN`.
