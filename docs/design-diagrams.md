# Smart Fuel Optimization System - Mermaid Design Diagrams

These diagrams are based on the SRS, the project requirements, and the current backend/frontend implementation.

## 1. Use Case Diagram

```mermaid
flowchart TD
    User[User: Individual / Organizational / Admin]
    UC1[Register / Login]
    UC2[Manage Profile]
    UC3[Manage Vehicles]
    UC4[Log Fuel Purchase]
    UC5[Plan Trip]
    UC6[Set Monthly Budget]
    UC7[View Dashboard and Alerts]

    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5
    User --> UC6
    User --> UC7
```

## 2. System Architecture Design Diagram

```mermaid
flowchart LR
    Browser[Web Browser]
    React[React Frontend<br/>Router + Pages + AuthContext]
    API[Express REST API]
    Auth[Auth Middleware]
    Controllers[Controllers<br/>Auth / Vehicle / Fuel / Trip / Budget / Dashboard]
    Services[Trip Optimization Service]
    Models[Mongoose Models]
    DB[(MongoDB)]
    Ext[Route Engine / Map API<br/>planned integration]

    Browser --> React
    React --> API
    API --> Auth
    Auth --> Controllers
    Controllers --> Services
    Controllers --> Models
    Services --> Models
    Models --> DB
    React -. optional map data .-> Ext
```

## 3. Entity Relationship Diagram (ERD) / Database Design

```mermaid
erDiagram
    USER ||--o{ VEHICLE : owns
    USER ||--o{ FUEL_RECORD : logs
    USER ||--o{ TRIP : plans
    USER ||--o{ BUDGET : sets
    VEHICLE ||--o{ FUEL_RECORD : linked_to
    VEHICLE ||--o{ TRIP : used_in

    USER {
        string _id PK
        string name
        string email
        string password
        string role
    }

    VEHICLE {
        string _id PK
        string userId FK
        string name
        string type
        number fuelEfficiencyKmPerLiter
        number tankCapacityLiters
    }

    FUEL_RECORD {
        string _id PK
        string userId FK
        string vehicleId FK
        date date
        number quantityLiters
        number cost
    }

    TRIP {
        string _id PK
        string userId FK
        string vehicleId FK
        string start
        string destination
        number distanceKm
        number estimatedFuelLiters
        number estimatedTravelTimeMinutes
        boolean optimized
        string crisisRecommendation
    }

    BUDGET {
        string _id PK
        string userId FK
        string month
        number amount
    }
```

## 4. Class Diagram

```mermaid
classDiagram
    class User {
        +String id
        +String name
        +String email
        +String password
        +String role
    }

    class Vehicle {
        +String id
        +String userId
        +String name
        +String type
        +Number fuelEfficiencyKmPerLiter
        +Number tankCapacityLiters
    }

    class FuelRecord {
        +String id
        +String userId
        +String vehicleId
        +Date date
        +Number quantityLiters
        +Number cost
    }

    class Trip {
        +String id
        +String userId
        +String vehicleId
        +String start
        +String destination
        +Number distanceKm
        +Number estimatedFuelLiters
        +Number estimatedTravelTimeMinutes
        +Boolean optimized
        +String crisisRecommendation
    }

    class Budget {
        +String id
        +String userId
        +String month
        +Number amount
    }

    class AuthController {
        +register()
        +login()
        +me()
    }

    class VehicleController {
        +listVehicles()
        +createVehicle()
        +updateVehicle()
        +deleteVehicle()
    }

    class FuelController {
        +listFuelRecords()
        +createFuelRecord()
        +updateFuelRecord()
        +deleteFuelRecord()
    }

    class TripController {
        +listTrips()
        +createTrip()
    }

    class BudgetController {
        +listBudgets()
        +upsertBudget()
    }

    class DashboardController {
        +dashboard()
    }

    class TripService {
        +optimizeTrip()
    }

    class AuthContext {
        +user
        +login()
        +register()
        +logout()
    }

    User "1" --> "0..*" Vehicle : owns
    User "1" --> "0..*" FuelRecord : logs
    User "1" --> "0..*" Trip : plans
    User "1" --> "0..*" Budget : sets
    Vehicle "1" --> "0..*" FuelRecord : records
    Vehicle "1" --> "0..*" Trip : used_in
    TripController --> TripService : uses
    AuthController --> User : manages
    VehicleController --> Vehicle : manages
    FuelController --> FuelRecord : manages
    TripController --> Trip : manages
    BudgetController --> Budget : manages
    DashboardController --> FuelRecord : reads
    DashboardController --> Trip : reads
    DashboardController --> Budget : reads
```

## 5. Sequence Diagrams

### 5.1 Authentication Flow

```mermaid
sequenceDiagram
    actor User
    participant LoginPage
    participant AuthContext
    participant ApiClient
    participant AuthController
    participant UserModel
    participant DB

    User->>LoginPage: Enter credentials
    LoginPage->>AuthContext: login(email, password)
    AuthContext->>ApiClient: POST /api/auth/login
    ApiClient->>AuthController: login()
    AuthController->>UserModel: findOne({ email })
    UserModel->>DB: query user
    DB-->>UserModel: user document
    AuthController-->>AuthController: verify password and sign JWT
    AuthController-->>ApiClient: return token + user
    ApiClient-->>AuthContext: response
    AuthContext-->>LoginPage: store token and set user state
```

### 5.2 Vehicle Management Flow

```mermaid
sequenceDiagram
    actor User
    participant VehiclesPage
    participant ApiClient
    participant VehicleController
    participant VehicleModel
    participant DB

    User->>VehiclesPage: Submit vehicle form
    VehiclesPage->>ApiClient: POST /api/vehicles
    ApiClient->>VehicleController: createVehicle()
    VehicleController->>VehicleModel: create({ ...req.body, userId })
    VehicleModel->>DB: insert document
    DB-->>VehicleModel: saved vehicle
    VehicleController-->>ApiClient: 201 Created
    ApiClient-->>VehiclesPage: reload vehicle list
```

### 5.3 Trip Optimization Flow

```mermaid
sequenceDiagram
    actor User
    participant TripsPage
    participant ApiClient
    participant TripController
    participant VehicleModel
    participant TripService
    participant TripModel
    participant DB

    User->>TripsPage: Enter start, destination, crisis mode
    TripsPage->>ApiClient: POST /api/trips
    ApiClient->>TripController: createTrip()
    TripController->>VehicleModel: find vehicle by id and user
    VehicleModel->>DB: read vehicle profile
    DB-->>VehicleModel: vehicle data
    TripController->>TripService: optimizeTrip({...})
    TripService-->>TripController: distance, fuel, route, recommendation
    TripController->>TripModel: create trip record
    TripModel->>DB: insert trip
    DB-->>TripModel: saved trip
    TripController-->>ApiClient: trip + route response
    ApiClient-->>TripsPage: display optimized trip summary
```

### 5.4 Dashboard and Budget Alert Flow

```mermaid
sequenceDiagram
    actor User
    participant DashboardPage
    participant ApiClient
    participant DashboardController
    participant FuelRecordModel
    participant TripModel
    participant BudgetModel
    participant DB

    User->>DashboardPage: Open dashboard
    DashboardPage->>ApiClient: GET /api/dashboard
    ApiClient->>DashboardController: dashboard()
    DashboardController->>FuelRecordModel: find fuel records for user
    FuelRecordModel->>DB: query
    DashboardController->>TripModel: find trips for user
    TripModel->>DB: query
    DashboardController->>BudgetModel: find monthly budget
    BudgetModel->>DB: query
    DB-->>DashboardController: aggregated data
    DashboardController-->>ApiClient: totals, charts, alerts
    ApiClient-->>DashboardPage: render dashboard cards and alerts
```

## 6. Interface Design / UI Navigation Diagram

```mermaid
flowchart TD
    Login[Login Page]
    Register[Register Page]
    Protected[ProtectedRoute Gate]
    Dashboard[Dashboard Page]
    Vehicles[Vehicles Page]
    Fuel[Fuel Records Page]
    Trips[Trips Page]
    Budgets[Budgets Page]
    Navbar[Navbar]

    Login -->|success| Protected
    Register -->|success| Protected
    Protected --> Dashboard
    Protected --> Vehicles
    Protected --> Fuel
    Protected --> Trips
    Protected --> Budgets
    Navbar --> Dashboard
    Navbar --> Vehicles
    Navbar --> Fuel
    Navbar --> Trips
    Navbar --> Budgets
```

## 7. Test Case Flow Diagram

```mermaid
flowchart TD
    Start[Start Test Scenarios]
    TC1[TC1: Register / Login]
    TC2[TC2: Add Vehicle]
    TC3[TC3: Add Fuel Record]
    TC4[TC4: Plan Trip with Crisis Mode]
    TC5[TC5: Set Monthly Budget]
    TC6[TC6: View Dashboard and Alerts]
    TC7[TC7: Validate CRUD and Error Handling]

    Start --> TC1 --> TC2 --> TC3 --> TC4 --> TC5 --> TC6 --> TC7
```
