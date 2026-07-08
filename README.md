# NVD - National Vulnerability Database Explorer

A full-stack web application for exploring and analyzing vulnerabilities from the National Vulnerability Database (NVD).

## Overview

NVD Explorer provides a comprehensive interface for security professionals and researchers to browse, search, and analyze CVE vulnerabilities with detailed CVSS scoring and analytics.

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based auth with bcrypt password hashing

### Frontend
- **Framework**: React 18 with Vite
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios

## Features

- Browse and search CVE vulnerabilities from NVD
- Interactive CVSS v3.1 score calculator
- Vulnerability analytics dashboard with charts
- User authentication and authorization system
- Admin panel for managing users and vulnerability data
- Personal watchlist for tracking specific CVEs
- Advanced search with multi-parameter filtering
- CVE comparison tool for side-by-side analysis
- Keyboard shortcuts for power users
- Dark mode support
- Responsive design for all screen sizes

## Getting Started

### Prerequisites
- Node.js >= 18.0.0
- MongoDB >= 6.0
- npm or yarn

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB URI and JWT secret
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Project Structure
```
NVD/
+-- backend/
|   +-- src/
|   |   +-- config/       # Database and app configuration
|   |   +-- controllers/  # Request handlers and business logic
|   |   +-- middlewares/   # Auth, error handling, logging
|   |   +-- models/       # Mongoose schemas and models
|   |   +-- routes/       # Express route definitions
|   |   +-- scripts/      # Database seeding utilities
|   |   +-- services/     # Query builder and services
|   |   +-- utils/        # Constants, token gen, importer
|   +-- server.js         # Application entry point
|   +-- package.json
+-- frontend/
|   +-- src/
|   |   +-- components/   # Reusable UI components
|   |   +-- hooks/        # Custom React hooks
|   |   +-- pages/        # Page-level components
|   |   +-- redux/        # Redux store and slices
|   |   +-- routes/       # Route guards
|   |   +-- services/     # API service layer
|   |   +-- utils/        # Helper functions and constants
|   +-- index.html
|   +-- package.json
+-- README.md
```

## API Endpoints

### Authentication
- POST /api/auth/register - Register new user
- POST /api/auth/login - User login

### Vulnerabilities
- GET /api/vulnerabilities - List vulnerabilities with pagination
- GET /api/vulnerabilities/:id - Get vulnerability details
- POST /api/vulnerabilities - Create vulnerability (admin)
- PUT /api/vulnerabilities/:id - Update vulnerability (admin)
- DELETE /api/vulnerabilities/:id - Delete vulnerability (admin)

### Search
- GET /api/search - Advanced search with filters

### Statistics
- GET /api/stats/overview - Dashboard statistics
- GET /api/stats/trends - Vulnerability trends over time
- GET /api/stats/severity - Severity distribution

### Admin
- GET /api/admin/users - List all users
- PUT /api/admin/users/:id - Update user role
- DELETE /api/admin/users/:id - Delete user

## License

This project is for educational purposes.

## 🔐 Authentication System

The platform features a complete JWT-based authentication system:

- **Registration** with email validation and role selection
- **Login** with JWT token issuance and secure session management
- **Protected Routes** with role-based access control (User/Admin)
- **Profile Management** with editable user details

## 🎨 Auth UI Redesign (v2)

The authentication pages have been redesigned with reusable components:

| Component | Purpose |
|-----------|--------|
| `AuthLayout` | Shared layout with aurora background effects |
| `AuthBrandPanel` | Left panel with parallax SVG and feature list |
| `AuthInput` | Floating-label input with spotlight border glow |
| `AuthButton` | Submit button with shimmer sweep and ripple effects |
| `AuthToast` | Notification toast with auto-dismiss progress bar |
| `CustomCheckbox` | Animated checkbox with draw-check animation |
| `Logo` | Isometric prism brand mark (inline SVG) |

## ⚙️ Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Default |
|----------|-------------|--------|
| `PORT` | Server port | `5000` |
| `MONGO_URI` | MongoDB connection string | — |
| `JWT_SECRET` | Secret key for JWT signing | — |
| `JWT_EXPIRE` | Token expiration duration | `30d` |

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|------------|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login and get JWT |
| GET | `/api/auth/profile` | Yes | Get user profile |

### Vulnerabilities
| Method | Endpoint | Auth | Description |
|--------|----------|------|------------|
| GET | `/api/vulnerabilities` | Yes | List CVEs (paginated) |
| GET | `/api/vulnerabilities/:id` | Yes | Get CVE by ID |
| POST | `/api/search` | Yes | Advanced search |
| GET | `/api/stats/overview` | Yes | Dashboard statistics |

## 📂 Project Structure

```
NVD/
├── backend/
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── controllers/   # Route handlers
│   │   ├── middlewares/    # Auth, error, logger
│   │   ├── models/        # Mongoose schemas
│   │   ├── routes/        # API route definitions
│   │   ├── services/      # Query builder
│   │   └── utils/         # JWT, constants
│   └── server.js          # Entry point
├── frontend/
│   └── src/
│       ├── components/    # Reusable UI components
│       ├── hooks/         # Custom React hooks
│       ├── pages/         # Page-level components
│       ├── redux/         # State management
│       ├── routes/        # Route guards
│       ├── services/      # API client layer
│       └── utils/         # Helpers and constants
└── README.md
```

## 🚀 Deployment

### Frontend (Netlify)
1. Push to `main` branch — auto-deploys via Netlify
2. SPA redirects handled by `public/_redirects`
3. Environment variables set in Netlify dashboard

### Backend (Render / Railway)
1. Set `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRE` env vars
2. Build command: `npm install`
3. Start command: `node server.js`

## ❓ Troubleshooting

**MongoDB connection fails:**
- Verify `MONGO_URI` in `.env` — ensure IP whitelist includes your IP
- Check MongoDB Atlas cluster status

**JWT token expired:**
- Default expiry is 30 days — adjust `JWT_EXPIRE` in `.env`
- Clear browser localStorage and re-login

**Frontend shows blank page:**
- Check browser console for errors
- Verify `VITE_API_URL` points to the running backend

## 🏁 Quick Start

```bash
# Clone
git clone https://github.com/mananjani2102/NVD.git
cd NVD

# Backend
cd backend && npm install
cp .env.example .env   # Add your MongoDB URI
node server.js

# Frontend (new terminal)
cd frontend && npm install
npm run dev
```


## API Summary
Endpoints are documented inline.

## Env Guide
Refer to `.env.example` for details.

## Deployment
Run `npm run build` for production.

## Troubleshooting
Check the console for errors.
