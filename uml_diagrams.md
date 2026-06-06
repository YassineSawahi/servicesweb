# TrafficOS — UML Diagrams

## 1. Use Case Diagram

```mermaid
graph TD
    OPERATOR((Operator))
    ADMIN((Admin))

    OPERATOR --> UC1[Register / Login]
    OPERATOR --> UC2[View Dashboard Overview]
    OPERATOR --> UC3[Register a Vehicle]
    OPERATOR --> UC4[View Vehicles List]
    OPERATOR --> UC5[Record GPS Position]
    OPERATOR --> UC6[Create Traffic Zone]
    OPERATOR --> UC7[Update Zone Density]
    OPERATOR --> UC8[Report an Incident]
    OPERATOR --> UC9[Update Incident Status]
    OPERATOR --> UC10[Receive Real-time Notifications]

    ADMIN --> UC1
    ADMIN --> UC2
    ADMIN --> UC3
    ADMIN --> UC4
    ADMIN --> UC5
    ADMIN --> UC6
    ADMIN --> UC7
    ADMIN --> UC8
    ADMIN --> UC9
    ADMIN --> UC10
    ADMIN --> UC11[Delete Incident]
    ADMIN --> UC12[Manage User Roles]
    ADMIN --> UC13[Broadcast System Alert]

    UC7 --> UC14{{"Compute Congestion Level\n(FAIBLE / MOYEN / ELEVE)"}}
    UC8 --> UC15{{"Auto-broadcast Notification\nto All Users"}}
    UC9 --> UC15
```

---

## 2. Class Diagram (Domain Model)

```mermaid
classDiagram
    class User {
        +String id
        +String email
        +String password
        +Role role
        +DateTime createdAt
        +login()
        +register()
    }

    class Vehicle {
        +String id
        +String registrationPlate
        +String model
        +DateTime createdAt
        +getPositions()
    }

    class VehiclePosition {
        +String id
        +String vehicleId
        +Float lat
        +Float lng
        +DateTime timestamp
    }

    class TrafficZone {
        +String id
        +String name
        +Float density
        +CongestionLevel congestionLevel
        +DateTime createdAt
        +updateDensity(Float)
        +computeCongestionLevel()
    }

    class Incident {
        +String id
        +IncidentType type
        +IncidentStatus status
        +String description
        +Float lat
        +Float lng
        +DateTime createdAt
        +updateStatus(IncidentStatus)
    }

    class Notification {
        +String id
        +String userId
        +String message
        +Boolean isRead
        +DateTime createdAt
        +markAsRead()
    }

    class Role {
        <<enumeration>>
        ADMIN
        OPERATOR
    }

    class CongestionLevel {
        <<enumeration>>
        FAIBLE
        MOYEN
        ELEVE
    }

    class IncidentType {
        <<enumeration>>
        ACCIDENT
        TRAVAUX
        ROUTE_FERMEE
        EMBOUTEILLAGE
    }

    class IncidentStatus {
        <<enumeration>>
        SIGNALE
        EN_COURS
        RESOLU
    }

    User "1" --> "0..*" Notification : receives
    User --> Role : has
    Vehicle "1" --> "0..*" VehiclePosition : has
    TrafficZone --> CongestionLevel : classified as
    Incident --> IncidentType : typed as
    Incident --> IncidentStatus : has status
```

---

## 3. Sequence Diagram — Incident Creation with Notification

```mermaid
sequenceDiagram
    actor User
    participant Dashboard
    participant APIGateway
    participant IncidentService
    participant NotifService
    participant WebSocket

    User->>Dashboard: Fill incident form & click Report
    Dashboard->>APIGateway: mutation createIncident(input)
    APIGateway->>IncidentService: createIncident(input)
    IncidentService->>IncidentService: Save to PostgreSQL
    IncidentService-->>APIGateway: { id, type, status }
    APIGateway-->>Dashboard: incident created

    Dashboard->>APIGateway: mutation broadcastAlert(message)
    APIGateway->>NotifService: broadcastAlert(message)
    NotifService->>WebSocket: server.emit("notification", payload)
    WebSocket-->>Dashboard: "notification" event received
    Dashboard->>Dashboard: Show bell badge + update panel
```

---

## 4. Architecture Diagram (Component View)

```mermaid
graph TB
    subgraph Frontend["Frontend (Vue 3 - :4200)"]
        D[Dashboard SPA]
    end

    subgraph Backend["Backend (NestJS Microservices)"]
        GW[API Gateway :4000\nApollo Federation]
        AUTH[Auth Service :3000\nREST + JWT]
        VS[Vehicle Service :3001\nGraphQL Subgraph]
        TS[Traffic Service :3002\nGraphQL Subgraph]
        IS[Incident Service :3003\nGraphQL Subgraph]
        NS[Notification Service :3004\nGraphQL + WebSocket]
    end

    subgraph Data["Data Layer"]
        DB[(PostgreSQL\nDocker :5432)]
    end

    D -- REST --> AUTH
    D -- GraphQL --> GW
    D -- WebSocket --> NS

    GW -- Federation --> VS
    GW -- Federation --> TS
    GW -- Federation --> IS
    GW -- Federation --> NS

    VS -- Prisma --> DB
    TS -- Prisma --> DB
    IS -- Prisma --> DB
    NS -- Prisma --> DB
    AUTH -- Prisma --> DB
```
