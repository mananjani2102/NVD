<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=10B981&height=200&section=header&text=NVD%20Platform&fontSize=54&fontColor=ffffff&animation=twinkling&fontAlignY=36&desc=National%20Vulnerability%20Database%20%E2%80%94%20Full-Stack%20Security%20Intelligence%20Platform&descAlignY=58&descSize=15&descColor=a0aec0" width="100%" />

<br/>

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=16&duration=2800&pause=900&color=10B981&center=true&vCenter=true&multiline=true&repeat=true&width=720&height=60&lines=Ingesting+%26+Indexing+Millions+of+CVE+Records+at+Scale;Full-Text+Search+%E2%80%A2+CVSS+Analytics+%E2%80%A2+Role-Based+Access+Control;Built+on+MongoDB+%E2%80%A2+Express+%E2%80%A2+React+%E2%80%A2+Node.js" alt="Typing SVG" />

<br/><br/>

<!-- Tech Stack Badges -->
<img src="https://img.shields.io/badge/Node.js-v18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
<img src="https://img.shields.io/badge/Express.js-4.x-000000?style=for-the-badge&logo=express&logoColor=white" />
<img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
<img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
<br/>
<img src="https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white" />
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
<img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
<img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />

<br/><br/>

<!-- Status Badges -->
<img src="https://img.shields.io/badge/Status-Active-10B981?style=flat-square" />
<img src="https://img.shields.io/badge/License-Proprietary-ef4444?style=flat-square" />
<img src="https://img.shields.io/badge/API-REST%20v1-f97316?style=flat-square" />
<img src="https://img.shields.io/badge/Auth-JWT%20%2B%20RBAC-6366f1?style=flat-square" />
<img src="https://img.shields.io/badge/Dataset-NVD%20CVE-0ea5e9?style=flat-square" />

<br/><br/>

<!-- Deployment Badges -->
[![Frontend](https://img.shields.io/badge/FRONTEND-Netlify-10B981?style=flat-square&logo=netlify&logoColor=white&labelColor=0d1117)](https://nvd-frontend.netlify.app/)
&nbsp;
[![Backend](https://img.shields.io/badge/BACKEND%20API-Render-6366f1?style=flat-square&logo=render&logoColor=white&labelColor=0d1117)](https://nvd-3vkl.onrender.com)
&nbsp;
[![API Docs](https://img.shields.io/badge/API%20REFERENCE-Postman-f97316?style=flat-square&logo=postman&logoColor=white&labelColor=0d1117)](https://documenter.getpostman.com/view/50839212/2sBXwmRYhA)

</div>

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2&section=header" width="100%" />

<br/>

## Table of Contents

- [Live Links](#live-links)
- [Overview](#overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [API Reference](#api-reference)
- [Authentication](#authentication)
- [Frontend Architecture](#frontend-architecture)
- [Security](#security)
- [Development Guidelines](#development-guidelines)
- [Roadmap](#roadmap)
- [License](#license)

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## Live Links

<div align="center">

<br/>

<a href="https://nvd-frontend.netlify.app/">
  <img src="https://img.shields.io/badge/FRONTEND%20DEPLOYMENT-nvd--frontend.netlify.app-10B981?style=for-the-badge&logo=netlify&logoColor=white&labelColor=0d1117" height="36" />
</a>
&nbsp;&nbsp;
<a href="https://nvd-3vkl.onrender.com">
  <img src="https://img.shields.io/badge/BACKEND%20API-nvd--3vkl.onrender.com-6366f1?style=for-the-badge&logo=render&logoColor=white&labelColor=0d1117" height="36" />
</a>
&nbsp;&nbsp;
<a href="https://documenter.getpostman.com/view/50839212/2sBXwmRYhA">
  <img src="https://img.shields.io/badge/API%20REFERENCE-View%20on%20Postman-f97316?style=for-the-badge&logo=postman&logoColor=white&labelColor=0d1117" height="36" />
</a>

<br/><br/>

<table>
<thead>
<tr>
<th align="left">&nbsp;&nbsp;Service</th>
<th align="left">&nbsp;&nbsp;Platform</th>
<th align="left">&nbsp;&nbsp;URL</th>
<th align="left">&nbsp;&nbsp;Stack</th>
</tr>
</thead>
<tbody>
<tr>
<td>&nbsp;&nbsp;<b>Frontend</b></td>
<td>&nbsp;&nbsp;Netlify</td>
<td>&nbsp;&nbsp;<a href="https://nvd-frontend.netlify.app/"><code>nvd-frontend.netlify.app</code></a></td>
<td>&nbsp;&nbsp;React 18 &nbsp;·&nbsp; Vite &nbsp;·&nbsp; Tailwind CSS</td>
</tr>
<tr>
<td>&nbsp;&nbsp;<b>Backend API</b></td>
<td>&nbsp;&nbsp;Render</td>
<td>&nbsp;&nbsp;<a href="https://nvd-3vkl.onrender.com"><code>nvd-3vkl.onrender.com</code></a></td>
<td>&nbsp;&nbsp;Node.js &nbsp;·&nbsp; Express &nbsp;·&nbsp; MongoDB Atlas</td>
</tr>
<tr>
<td>&nbsp;&nbsp;<b>API Reference</b></td>
<td>&nbsp;&nbsp;Postman</td>
<td>&nbsp;&nbsp;<a href="https://documenter.getpostman.com/view/50839212/2sBXwmRYhA"><code>documenter.getpostman.com</code></a></td>
<td>&nbsp;&nbsp;REST v1 &nbsp;·&nbsp; Full Endpoint Coverage</td>
</tr>
</tbody>
</table>

</div>

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## Overview

<img align="right" src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=12&duration=4000&pause=500&color=10B981&vCenter=true&multiline=true&repeat=true&width=280&height=80&lines=%E2%96%B6+Millions+of+CVE+Records;%E2%96%B6+Real-Time+CVSS+Analytics;%E2%96%B6+Role-Based+Access+Control;%E2%96%B6+Full-Text+CVE+Search" />

The NVD Platform centralizes vulnerability intelligence by processing millions of structured CVE records sourced from the National Vulnerability Database. It is designed around two distinct access tiers.

**Administrators** have full control over the data lifecycle — creating, updating, and deleting vulnerability records, managing user accounts, assigning roles, and accessing system-wide analytics with aggregated statistics, severity breakdowns, and vendor-level reporting.

**Standard Users** receive a read-oriented interface for exploring the dataset. They can perform full-text searches, apply multi-parameter filters by severity, CVSS score, date range, vendor, and product, compare CVE records side-by-side, calculate CVSS scores interactively, and view complete metadata for any vulnerability entry.

The backend is explicitly optimized for large dataset performance. All high-frequency query paths use compound MongoDB indexes. Aggregation pipelines handle statistical computations server-side. Pagination is enforced at the API layer to bound response sizes regardless of dataset scale.

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## Architecture

```mermaid
graph TB
    subgraph Client["Frontend — React SPA"]
        direction LR
        A[Pages] --> B[Redux Store]
        B --> C[Axios Services]
        A --> D[React Router DOM]
    end

    subgraph Server["Backend — Express API"]
        direction LR
        E[Routes] --> F[Controllers]
        F --> G[Services]
        G --> H[Mongoose Models]
    end

    subgraph DB["Data Layer"]
        I[(MongoDB Atlas)]
        J[(NVD Dataset)]
    end

    subgraph Middleware["Middleware Chain"]
        K[authenticate]
        L[authorize]
        M[rate-limit]
        N[validate]
        O[helmet]
    end

    Client -->|"HTTP REST /api/v1"| Middleware
    Middleware --> Server
    Server --> DB
    J -->|"importData.js"| I

    style Client fill:#1a1a2e,stroke:#10B981,color:#fff
    style Server fill:#16213e,stroke:#6366f1,color:#fff
    style DB fill:#0f3460,stroke:#f97316,color:#fff
    style Middleware fill:#1a1a2e,stroke:#ef4444,color:#fff
```

<br/>

The application follows a layered MVC architecture on the backend and a component-driven, unidirectional data flow architecture on the frontend. All communication occurs over a versioned REST API.

| Layer | Location | Responsibility |
|---|---|---|
| Routes | `backend/src/routes/` | URL structure and controller delegation |
| Controllers | `backend/src/controllers/` | Request parsing and response formatting |
| Services | `backend/src/services/` | Business logic and database interaction |
| Models | `backend/src/models/` | Schema definition and index management |
| Middlewares | `backend/src/middlewares/` | Auth, rate limiting, logging, error handling |
| Validations | `backend/src/validations/` | Input schema enforcement |

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## Tech Stack

### Backend

| Technology | Version | Purpose |
|---|---|---|
| ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) | v18+ | Server-side JavaScript runtime |
| ![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white) | 4.x | HTTP framework for routing and middleware |
| ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white) | Atlas | Primary document store for CVE and user data |
| ![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=flat-square&logo=mongoose&logoColor=white) | 7.x | ODM for schema enforcement and query abstraction |
| ![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white) | — | Stateless authentication with signed expiring tokens |
| ![bcryptjs](https://img.shields.io/badge/bcryptjs-525252?style=flat-square) | — | Password hashing with configurable salt rounds |
| ![Helmet](https://img.shields.io/badge/Helmet-white?style=flat-square) | — | Secure HTTP response header configuration |

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| ![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black) | 18 | Component-based UI library |
| ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) | 5.x | Build tooling and dev server with HMR |
| ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) | 3.x | Utility-first CSS with custom design token system |
| ![Redux](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=flat-square&logo=redux&logoColor=white) | 2.x | Centralized state with async thunk support |
| ![React Router](https://img.shields.io/badge/React_Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white) | 6.x | Client-side routing with protected route tiers |
| ![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat-square&logo=axios&logoColor=white) | — | HTTP client with interceptor-based auth handling |
| ![Recharts](https://img.shields.io/badge/Recharts-22b5bf?style=flat-square) | — | Composable charting for analytics visualizations |
| ![Lucide](https://img.shields.io/badge/Lucide_React-f97316?style=flat-square) | — | Consistent icon system across the UI |
| ![MUI](https://img.shields.io/badge/Material_UI-0081CB?style=flat-square&logo=mui&logoColor=white) | 5.x | Complex component layer for tables and dialogs |

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## Project Structure

<details>
<summary><b>Click to expand full directory tree</b></summary>

<br/>

```
national_vulnerability_database/
│
├── backend/
│   ├── src/
│   │   ├── config/                  # Database connection and app-level config
│   │   ├── controllers/             # Request handlers per resource domain
│   │   │   ├── authController.js
│   │   │   ├── vulnerabilityController.js
│   │   │   ├── statsController.js
│   │   │   └── userController.js
│   │   ├── routes/                  # Express route definitions
│   │   │   ├── authRoutes.js
│   │   │   ├── vulnerabilityRoutes.js
│   │   │   ├── statsRoutes.js
│   │   │   └── userRoutes.js
│   │   ├── models/                  # Mongoose schemas and model exports
│   │   │   ├── Vulnerability.js
│   │   │   └── User.js
│   │   ├── middlewares/             # Cross-cutting request interceptors
│   │   │   ├── authenticate.js
│   │   │   ├── authorize.js
│   │   │   ├── errorHandler.js
│   │   │   └── rateLimiter.js
│   │   ├── services/                # Business logic and DB interaction
│   │   │   ├── vulnerabilityService.js
│   │   │   ├── statsService.js
│   │   │   └── userService.js
│   │   ├── validations/             # Request body schemas
│   │   ├── utils/                   # Shared helpers and response formatters
│   │   ├── data/                    # Raw NVD JSON dataset files
│   │   └── app.js                   # Express initialization and middleware setup
│   │
│   ├── scripts/
│   │   └── importData.js            # One-time bulk NVD dataset import script
│   │
│   ├── server.js                    # HTTP server entry point
│   └── .env                         # Environment config (not committed)
│
├── frontend/
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   ├── pages/
│   │   │   ├── user/
│   │   │   │   ├── UserDashboard.jsx
│   │   │   │   ├── VulnerabilityList.jsx
│   │   │   │   ├── VulnerabilityDetail.jsx
│   │   │   │   ├── Analytics.jsx
│   │   │   │   ├── CVECompare.jsx
│   │   │   │   ├── CVSSCalculator.jsx
│   │   │   │   ├── GlobalSearch.jsx
│   │   │   │   ├── Profile.jsx
│   │   │   │   └── SettingsPage.jsx
│   │   │   └── admin/
│   │   │       ├── AdminDashboard.jsx
│   │   │       ├── ManageUsers.jsx
│   │   │       └── ManageVulnerabilities.jsx
│   │   ├── redux/
│   │   │   ├── store.js
│   │   │   └── slices/
│   │   │       ├── authSlice.js
│   │   │       ├── vulnerabilitySlice.js
│   │   │       ├── statsSlice.js
│   │   │       └── uiSlice.js
│   │   ├── services/                # Axios API modules per resource
│   │   ├── hooks/                   # Custom hooks for shared logic
│   │   ├── utils/                   # Frontend utilities and constants
│   │   └── main.jsx                 # Application entry point
│   │
│   ├── public/
│   └── vite.config.js
│
└── README.md
```

</details>

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## Getting Started

### Prerequisites

<table>
<tr>
<td>

![Node](https://img.shields.io/badge/Node.js-v18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

</td>
<td>

![npm](https://img.shields.io/badge/npm-v9+-CB3837?style=for-the-badge&logo=npm&logoColor=white)

</td>
<td>

![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

</td>
<td>

![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

</td>
</tr>
</table>

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/your-username/national_vulnerability_database.git
cd national_vulnerability_database
```

**2. Install dependencies**

```bash
# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

**3. Configure environment variables**

```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your values — see Environment Variables section
```

**4. Import the NVD dataset**

> This is a one-time operation. The script streams the source file in batches to handle files of any size without memory issues.

```bash
cd backend
node scripts/importData.js
```

**5. Start both servers**

```bash
# Terminal 1 — API server
cd backend && npm run dev

# Terminal 2 — Frontend dev server
cd frontend && npm run dev
```

<table>
<tr>
<td><b>Backend API</b></td>
<td><code>http://localhost:5000</code></td>
</tr>
<tr>
<td><b>Frontend</b></td>
<td><code>http://localhost:5173</code></td>
</tr>
</table>

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## Environment Variables

Create `backend/.env` with the following keys. Never commit this file — it is excluded by `.gitignore`.

```env
# ─── Server ──────────────────────────────────────────────────
PORT=5000
NODE_ENV=development

# ─── MongoDB ─────────────────────────────────────────────────
MONGO_URI=your_mongodb_atlas_connection_string

# ─── JWT ─────────────────────────────────────────────────────
JWT_SECRET=your_secure_randomly_generated_secret
JWT_EXPIRES_IN=7d

# ─── CORS ────────────────────────────────────────────────────
ALLOWED_ORIGIN=http://localhost:5173

# ─── Rate Limiting ───────────────────────────────────────────
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

> Use a cryptographically random string of at least 64 characters for `JWT_SECRET`. Do not use predictable values in any environment.

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## Database Setup

### Collections

| Collection | Description |
|---|---|
| `vulnerabilities` | All CVE records imported from the NVD dataset |
| `users` | Registered user accounts with hashed credentials and role assignments |

### Indexing Strategy

All high-frequency query paths are backed by compound MongoDB indexes defined directly on the Mongoose model.

| Field | Index Type | Query Pattern |
|---|---|---|
| `cveId` | Unique | Direct single-record lookups |
| `publishedDate` | Standard | Date-range filtering and chronological sorting |
| `severity` | Standard | Severity-based filtering |
| `cvssScore` | Standard | Score-range filtering and sorted results |
| `description` | Text | Full-text search across vulnerability descriptions |

### Data Import

`scripts/importData.js` reads raw NVD JSON files from `src/data/`, maps each record to the Mongoose schema, and performs batched bulk inserts into MongoDB using streaming reads. It is idempotent when run with the `--upsert` flag against an already-populated collection.

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## API Reference

> All endpoints are prefixed with `/api/v1`.
> Protected routes require `Authorization: Bearer <token>` in the request header.
> Full interactive documentation available at the [Postman Docs](https://documenter.getpostman.com/view/50839212/2sBXwmRYhA).

<details>
<summary><b>Authentication Endpoints</b></summary>

<br/>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/auth/register` | Public | Register a new user account |
| `POST` | `/api/v1/auth/login` | Public | Authenticate and receive a signed JWT |
| `GET` | `/api/v1/auth/me` | Protected | Retrieve the currently authenticated user profile |

</details>

<details>
<summary><b>Vulnerability Endpoints</b></summary>

<br/>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/vulnerabilities` | Protected | Paginated list of all records |
| `GET` | `/api/v1/vulnerabilities/:id` | Protected | Single record by CVE ID |
| `POST` | `/api/v1/vulnerabilities` | Admin | Create a new vulnerability record |
| `PUT` | `/api/v1/vulnerabilities/:id` | Admin | Update an existing record |
| `DELETE` | `/api/v1/vulnerabilities/:id` | Admin | Permanently delete a record |

</details>

<details>
<summary><b>Search and Filtering Endpoints</b></summary>

<br/>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/vulnerabilities/search` | Protected | Full-text search across descriptions and identifiers |
| `GET` | `/api/v1/vulnerabilities/filter` | Protected | Multi-parameter filtered query |
| `GET` | `/api/v1/vulnerabilities/sort` | Protected | Sorted results by a specified field |

**Supported Query Parameters**

| Parameter | Type | Description |
|---|---|---|
| `page` | Integer | Page number. Default: `1` |
| `limit` | Integer | Records per page. Default: `20`. Max: `100` |
| `severity` | String | `LOW` \| `MEDIUM` \| `HIGH` \| `CRITICAL` |
| `cvssMin` | Float | Minimum CVSS score `0.0 – 10.0` |
| `cvssMax` | Float | Maximum CVSS score `0.0 – 10.0` |
| `startDate` | ISO 8601 | Records published after this date |
| `endDate` | ISO 8601 | Records published before this date |
| `vendor` | String | Vendor name filter |
| `product` | String | Product name filter |
| `q` | String | Full-text search query |
| `sortBy` | String | Sort field: `cvssScore`, `publishedDate`, etc. |
| `order` | String | `asc` or `desc` |

</details>

<details>
<summary><b>Statistics and Analytics Endpoints</b></summary>

<br/>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/stats/summary` | Protected | Total count, severity distribution, average CVSS score |
| `GET` | `/api/v1/stats/by-severity` | Protected | Vulnerability count grouped by severity level |
| `GET` | `/api/v1/stats/by-year` | Protected | Vulnerability count grouped by publication year |
| `GET` | `/api/v1/stats/top-vendors` | Admin | Top vendors ranked by vulnerability count |

</details>

<details>
<summary><b>User Management Endpoints (Admin Only)</b></summary>

<br/>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/users` | Admin | List all registered users |
| `GET` | `/api/v1/users/:id` | Admin | Retrieve a specific user by ID |
| `PUT` | `/api/v1/users/:id` | Admin | Update a user's role or account status |
| `DELETE` | `/api/v1/users/:id` | Admin | Delete a user account |

</details>

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## Authentication

```mermaid
sequenceDiagram
    autonumber
    participant C as Client
    participant M as Middleware
    participant S as Auth Service
    participant DB as MongoDB

    Note over C,DB: Registration Flow
    C->>M: POST /auth/register { name, email, password }
    M->>M: Validate request body schema
    M->>S: Forward validated payload
    S->>DB: Check existing email
    DB-->>S: Not found
    S->>S: bcrypt.hash(password, 12)
    S->>DB: Insert user { role: "user" }
    S-->>C: 201 { token: "eyJ..." }

    Note over C,DB: Login Flow
    C->>M: POST /auth/login { email, password }
    M->>S: Forward credentials
    S->>DB: Find user by email
    DB-->>S: User document
    S->>S: bcrypt.compare(password, hash)
    S-->>C: 200 { token: "eyJ..." }

    Note over C,DB: Protected Request
    C->>M: GET /vulnerabilities<br/>Authorization: Bearer eyJ...
    M->>M: jwt.verify(token, JWT_SECRET)
    M->>M: Attach decoded payload to req.user
    M-->>C: 401 Unauthorized (if invalid/expired)
```

<br/>

The system uses JSON Web Tokens and operates entirely stateless. No session data is stored server-side. The `authenticate` middleware verifies the token signature and expiry on every protected request. The `authorize` middleware runs downstream on admin-only routes and enforces `req.user.role === "admin"` before the request reaches the controller.

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## Frontend Architecture

### State Management

| Slice | Manages |
|---|---|
| `authSlice` | Current user, JWT token, authentication status |
| `vulnerabilitySlice` | CVE list, active filters, pagination state, loading flags |
| `statsSlice` | Analytics data for dashboard and statistics visualizations |
| `uiSlice` | Theme preference, sidebar state, notification messages |

### Route Protection Tiers

```mermaid
flowchart LR
    A([Request]) --> B{Has Token?}
    B -- No --> C[/login]
    B -- Yes --> D{Role Check}
    D -- user --> E[User Routes]
    D -- admin --> F[Admin Routes]
    D -- mismatch --> G[/403]

    subgraph E[User Routes]
        direction TB
        E1[Dashboard]
        E2[Vulnerability List]
        E3[CVE Detail]
        E4[Analytics]
        E5[CVE Compare]
        E6[CVSS Calculator]
        E7[Global Search]
        E8[Profile / Settings]
    end

    subgraph F[Admin Routes]
        direction TB
        F1[Admin Dashboard]
        F2[Manage Vulnerabilities]
        F3[Manage Users]
    end

    style E fill:#0f3460,stroke:#10B981,color:#fff
    style F fill:#3d0f0f,stroke:#ef4444,color:#fff
```

### Page Modules

<details>
<summary><b>User Dashboard</b></summary>

Live summary statistics drawn from `/api/v1/stats/summary`. Severity breakdown with donut chart visualization. Recent vulnerabilities feed, CVE trend line chart, and CVSSv3 score distribution histogram. All data computed from the live NVD dataset — no hardcoded values.

</details>

<details>
<summary><b>Vulnerability List</b></summary>

Paginated, searchable table with multi-parameter filter controls. Sorting by CVSS score, severity, and publication date. Direct navigation to individual CVE detail views.

</details>

<details>
<summary><b>Vulnerability Detail</b></summary>

Full CVE metadata display including CVSSv3 vector breakdown. Metric cards with color-coded severity indicators. Publication and modification timestamps.

</details>

<details>
<summary><b>Analytics</b></summary>

Monthly trend charts showing total, high, and critical CVE counts. Severity distribution pie chart. Top vendor bar chart ranked by vulnerability count. CVSS score distribution histogram. All charts driven by live aggregation endpoints.

</details>

<details>
<summary><b>CVE Compare</b></summary>

Side-by-side comparison of two CVE records retrieved from the live API. Field-level difference highlighting for CVSS score, attack vector, attack complexity, privileges required, and publication date.

</details>

<details>
<summary><b>CVSS Calculator</b></summary>

Interactive CVSSv3 base score calculator. Metric selection UI with real-time score computation and severity badge output.

</details>

<details>
<summary><b>Global Search</b></summary>

Cross-dataset full-text search using `/api/v1/vulnerabilities/search`. Query state persisted in URL parameters for shareable and bookmarkable searches.

</details>

<details>
<summary><b>Admin Dashboard</b></summary>

Vulnerability CRUD interface with inline editing and delete confirmation dialogs. User management table with role assignment and account controls. Summary cards for total records, recent additions, and critical CVE counts. Vendor analytics accessible only to admin-tier users.

</details>

### Theming

Light and dark modes are both supported. Theme preference is stored in `uiSlice` and persisted to localStorage between sessions. All color tokens are defined as CSS custom properties, enabling consistent theming across every component without per-element overrides. The dark mode uses a true black base (`#0a0a0a`) rather than a tinted dark color, ensuring professional contrast with accent colors.

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## Security

```mermaid
graph LR
    REQ([Incoming Request]) --> H[Helmet Headers]
    H --> RL[Rate Limiter]
    RL --> CORS[CORS Policy]
    CORS --> AUTH[authenticate]
    AUTH --> ROLE[authorize]
    ROLE --> VAL[validate]
    VAL --> CTRL[Controller]

    H:::green
    RL:::orange
    CORS:::blue
    AUTH:::purple
    ROLE:::red
    VAL:::yellow
    CTRL:::teal

    classDef green fill:#064e3b,stroke:#10B981,color:#fff
    classDef orange fill:#431407,stroke:#f97316,color:#fff
    classDef blue fill:#0c2a4a,stroke:#3b82f6,color:#fff
    classDef purple fill:#2e1065,stroke:#a855f7,color:#fff
    classDef red fill:#450a0a,stroke:#ef4444,color:#fff
    classDef yellow fill:#3d2000,stroke:#f59e0b,color:#fff
    classDef teal fill:#042f2e,stroke:#14b8a6,color:#fff
```

| Layer | Control | Detail |
|---|---|---|
| Transport | Helmet.js | Sets `Content-Security-Policy`, `X-Frame-Options`, `Strict-Transport-Security`, `X-Content-Type-Options` on all responses |
| Rate Limiting | express-rate-limit | Per-IP request cap within a configurable time window. Excess requests receive `429 Too Many Requests` |
| CORS | cors middleware | Requests permitted only from `ALLOWED_ORIGIN`. All other origins rejected before application logic executes |
| Credentials | bcryptjs | Passwords hashed with salt factor 12. Never stored or transmitted in plain text |
| Authentication | JWT | Tokens signed with `JWT_SECRET`, carry an expiry claim. Verified on every protected request |
| Authorization | authorize middleware | Role checked server-side on every admin route. UI-level restrictions are supplementary, not authoritative |
| Input | Validation schemas | All request bodies validated before reaching the controller. Malformed or unexpected fields rejected with a structured error |

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## Development Guidelines

### Pull Request Standards

- Each pull request must be scoped to a single, clearly defined concern.
- Maximum three files changed per pull request.
- Added or modified lines must not exceed 350 per pull request.
- Every pull request requires a title and description explaining what changed and why.

### Commit Message Format

All commit messages must use the imperative mood and describe what the commit accomplishes.

```
# Acceptable
Add JWT expiry validation to authenticate middleware
Fix CVSS score calculation for partial metric vectors
Refactor vulnerability service to use aggregation pipeline

# Not acceptable
fix bug
update stuff
wip
changes
```

### Architecture Rules

- The MVC pattern is strictly enforced on the backend. Business logic belongs only in the service layer. Controllers handle request parsing and response formatting exclusively.
- All database interactions must go through Mongoose models.
- Frontend components must remain presentational. Data fetching and side effects belong in Redux thunks or custom hooks.
- No hardcoded values in source code. All configuration must come from environment variables or a centralized constants module.

### Code Quality Checklist

Before opening a pull request:

- [ ] All unused imports removed
- [ ] Dead code removed
- [ ] All `console.log` statements removed
- [ ] Functions are small, single-purpose, and clearly named
- [ ] Formatting is consistent with the existing codebase
- [ ] Linter passes with no errors

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## Roadmap

<table>
<tr>
<td width="50%">

**Real-Time Alerts**
WebSocket-based notification layer to push alerts when new critical vulnerabilities matching a user's configured product or vendor subscriptions are published.

</td>
<td width="50%">

**Elasticsearch Integration**
Replace MongoDB native text search with Elasticsearch for improved relevance ranking, fuzzy matching, faceted filtering, and sub-second query performance at scale.

</td>
</tr>
<tr>
<td width="50%">

**Saved Searches and Watchlists**
Persistent user-defined search queries and vendor/product watchlists with notification triggers on matching record additions or updates.

</td>
<td width="50%">

**AI-Based Risk Scoring**
Machine learning model integration to augment raw CVSS scores with exploitability likelihood predictions, surfacing high-risk records regardless of base score alone.

</td>
</tr>
<tr>
<td width="50%">

**Containerization**
Dockerfiles and `docker-compose.yml` for consistent local development environments and simplified production deployment.

</td>
<td width="50%">

**CI/CD Pipeline**
GitHub Actions workflow for automated linting, testing, and deployment on every merge to the main branch.

</td>
</tr>
</table>

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=10B981&height=2" width="100%" />

## License

Copyright (c) 2025 Manan Jani. All rights reserved.

Redistribution, modification, or commercial use of this software, in whole or in part, requires explicit written permission from the author.

<br/>

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=13&duration=3000&pause=1000&color=10B981&center=true&vCenter=true&width=500&lines=Built+with+precision.+Secured+by+design." />

<img src="https://capsule-render.vercel.app/api?type=waving&color=10B981&height=120&section=footer" width="100%" />

</div>
