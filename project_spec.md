# 🧺 Smart Resource Management System

## 1. Overview

This project is a web-based resource management system designed to help users efficiently manage shared washing machines.

The system allows users to:

* View available washing machines
* Track ongoing washing processes
* Identify current and previous users
* Avoid conflicts and mishandling of clothes

---

## 2. Objectives

* Provide real-time visibility of washing machine usage
* Reduce waiting time and confusion
* Improve accountability among users
* Enable contact between users if needed

---

## 3. Tech Stack

### Frontend

* React.js (Vite)
* Tailwind CSS

### Backend

* Node.js
* Express.js

### Database (Future Scope)

* MongoDB (preferred for flexibility)
* OR Supabase (for real-time features)

---

## 4. System Architecture

### High-Level Architecture

```
Frontend (React)
        ↓
Backend API (Node + Express)
        ↓
Database (MongoDB / Supabase)
```

### Data Flow

1. User interacts with UI
2. Frontend sends API request
3. Backend processes request
4. Data is updated
5. Response is sent back
6. UI updates accordingly

---

## 5. Core Features

### 5.1 View Resources

* Display all washing machines
* Show status: Available / Occupied

### 5.2 Track Washing Process

* Show current mode:

  * Washing
  * Rinsing
  * Spinning
* Display time remaining

### 5.3 User Tracking

* Show current user details
* Show previous user details
* Provide contact info (phone/email)

---

## 6. Data Model

### 6.1 Resource (Washing Machine)

```
{
  id: string,
  name: string,
  status: "available" | "occupied",

  currentUser: {
    userId: string,
    name: string,
    phone: string
  },

  lastUser: {
    userId: string,
    name: string,
    phone: string
  },

  metadata: {
    mode: "washing" | "rinsing" | "spinning",
    timeRemaining: number
  }
}
```

### 6.2 User

```
{
  id: string,
  name: string,
  phone: string
}
```

---

## 7. API Design

### GET /api/resources

* Fetch all washing machines

### POST /api/start/:id

* Start washing process
* Updates:

  * Moves currentUser → lastUser
  * Assigns new currentUser
  * Sets status to "occupied"

### POST /api/complete/:id

* Marks washing as complete
* Updates:

  * status → "available"
  * currentUser → null

### PATCH /api/update/:id (Optional)

* Update timeRemaining or mode

---

## 8. Frontend Structure

```
src/
├── components/
│   ├── ResourceCard.jsx
│   ├── ResourceList.jsx
│
├── pages/
│   └── Dashboard.jsx
│
├── hooks/
│   └── useBooking.js
```

---

## 9. UI Behavior

### When Machine is Available

* Show green status
* Display "Start Washing" button

### When Machine is Occupied

* Show red status
* Display:

  * Current user
  * Mode
  * Time remaining

### Previous User Section

* Show last user name
* Show contact details

---

## 10. Future Enhancements

* User authentication system
* Real-time updates using WebSockets
* Notifications when washing completes
* Mobile app version
* Multi-resource support (bikes, rooms, etc.)

---

## 11. Design Principles

* Component-based frontend design
* Separation of concerns (UI, logic, data)
* RESTful API architecture
* Scalable and flexible data model

---

## 12. Development Phases

### Phase 1 (MVP)

* Display machines
* Show status
* Mock data

### Phase 2

* Booking functionality
* State updates

### Phase 3

* Backend integration
* API communication

### Phase 4

* Database integration
* Advanced features

---

## 13. Summary

This project demonstrates a real-world resource management system with clear separation of frontend, backend, and data layers. It is designed to be scalable and adaptable for additional resource types beyond washing machines.
