# System Architecture

## 1. Overview

This document describes the architecture of the Smart Washing Machine Resource Management System.

The system follows a **3-tier architecture** separating frontend, backend, and data layers for scalability and maintainability.

---

## 2. High-Level Architecture

```
Frontend (React)
        ↓
Backend API (Node + Express)
        ↓
Data Layer (In-memory → Database)
```

---

## 3. Architectural Style

* Client-Server Architecture
* RESTful API Design
* Component-Based Frontend
* Modular Backend Structure

---

## 4. Frontend Architecture (React)

### Layers

#### 4.1 UI Layer (Components)

Responsible for rendering data.

* ResourceCard.jsx
* ResourceList.jsx
* FilterBar.jsx

#### 4.2 Logic Layer (Hooks)

Handles application logic and state.

* useBooking.js

#### 4.3 Page Layer

Combines UI and logic.

* Dashboard.jsx

### Flow

```
Dashboard
   ↓
useBooking (logic)
   ↓
ResourceList
   ↓
ResourceCard
```

---

## 5. Backend Architecture (Node + Express)

### Layers

#### 5.1 Routes Layer

Handles incoming HTTP requests.

* /api/resources
* /api/start/:id
* /api/complete/:id

#### 5.2 Controller Layer

Contains business logic.

* Fetch resources
* Start washing
* Complete washing

#### 5.3 Model Layer

Manages data.

* In-memory resource array
* Future: Database integration

### Flow

```
Route → Controller → Model → Response
```

---

## 6. Data Architecture

### Core Entity: Resource

```
Resource
 ├── id
 ├── name
 ├── status
 ├── currentUser
 ├── lastUser
 └── metadata
```

### Metadata Structure

* mode (washing | rinsing | spinning)
* timeRemaining (minutes)

---

## 7. API Communication Flow

### Example: Start Washing

```
User clicks button
   ↓
Frontend sends POST /api/start/:id
   ↓
Backend updates resource
   ↓
Response returned
   ↓
Frontend updates UI
```

---

## 8. State Management Strategy

* Local state using React useState
* Custom hook (useBooking) for business logic
* Future: API-based state with backend sync

---

## 9. Scalability Considerations

* Replace in-memory data with database (MongoDB/Supabase)
* Add authentication system
* Enable real-time updates (WebSockets)
* Extend resource types beyond washing machines

---

## 10. Design Principles

* Separation of Concerns
* Reusability (component-based UI)
* Simplicity over complexity
* Incremental development (MVP → scale)

---

## 11. Summary

The system is designed with a clear separation between frontend, backend, and data layers. It uses modular and scalable patterns to ensure future extensibility while keeping the current implementation simple and beginner-friendly.
