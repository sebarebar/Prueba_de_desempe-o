# Workspace Reservation System - SPA

Modern Single Page Application (SPA) developed in Vanilla JavaScript for managing workspace reservations (meeting rooms, private offices, coworking spaces, auditoriums, etc.).

---

## Project Objective

This project was created as a **performance evaluation test** to demonstrate skills in:

- Architecture of Single Page Applications (SPA) without frameworks
- Authentication system with roles (Admin / User)
- Route protection and authorization guards
- Consumption of REST APIs (using JSON Server)
- State persistence with LocalStorage
- Modular and maintainable code
- Responsive design with TailwindCSS

---

## Technologies Used

- **JavaScript (ES6+)**: Core language
- **Vite**: Development server and build tool
- **TailwindCSS**: Utility-first CSS framework
- **JSON Server**: Fake REST API for development
- **Concurrently**: To run frontend and backend simultaneously

---

##  Main Features

- Complete login and logout system
- Session persistence using LocalStorage
- Protected routes with role-based access control
- Dynamic sidebar that changes according to user role
- Custom 404 error page
- Modular architecture with separation of concerns
- Responsive and modern interface

---

##  Project Structure (Code Organization)

```bash
src/
├── api/
│   └── http.js                 # HTTP client configuration (fetch wrapper)
├── components/
│   └── Sidebar.js              # Reusable sidebar component
├── controllers/                # Business logic and event handling
│   ├── auth.controller.js
│   ├── reservation.controller.js
│   └── ...
├── services/                   # API services (data layer)
│   ├── auth.service.js
│   ├── reservation.service.js
│   └── workspace.service.js
├── utils/
│   ├── router.js               # SPA Router with guards
│   ├── session.js              # Session management
│   └── helpers.js              # General utilities
├── views/                      # UI views / pages
│   ├── login.view.js
│   ├── home.view.js
│   ├── reservations.view.js
│   └── ...
├── main.js                     # Application entry point
└── router.js                   # Route definitions