# Warehouse Logistics Management System (WLMS)

**CS Elective 2 — Finals: Activity #2 | Group 3 (BSCS 3B)**

A full-stack web application built with **React (Vite)** for the frontend and **PHP + MySQL** for the backend REST API. Designed for managing warehouse hubs, driver assignments, encrypted personnel data, and real-time shipment tracking.

## Project Structure

```text
warehouse-logistics-project/
├── frontend/                   # React + Vite UI (http://localhost:3000)
│   └── src/
│       ├── components/         # Shared UI (Sidebar, TopHeader, DetailModal, QuickSetupModal, Backlog)
│       ├── context/            # ThemeContext
│       ├── features/           # Domain modules (Auth, Dashboard, Drivers, Shipments, Warehouse)
│       ├── pages/              # Route pages (Landing, Home)
│       ├── services/           # Centralized API config (api.js)
│       ├── styles/             # Additional stylesheets
│       └── utils/              # Client-side helpers
├── backend/                    # PHP 8.2 + Apache REST API (http://localhost:8080/backend)
│   ├── _auth/                  # Login, registration, profile, users
│   ├── _logistics/             # Warehouses, drivers, shipments, quick setup
│   ├── _activities/            # Activity logs and dashboard stats
│   ├── _backlog/               # System backlog manager
│   ├── uploads/                # Uploaded shipment & profile images
│   ├── api.php                 # Front-controller router
│   ├── .htaccess               # Clean URL rewrites
│   ├── db.php                  # PDO database connection (env-configurable)
│   ├── config.php              # AES-256-GCM key configuration (env-configurable)
│   ├── encryption_helper.php   # AES-256-GCM encryption/decryption engine
│   └── Dockerfile              # PHP 8.2 + Apache container definition
├── database/
│   └── schema.sql              # MySQL schema (auto-loaded by Docker on first startup)
├── docs/                       # Historical project notes & summaries
├── docker-compose.yml          # Full local stack (Frontend, Backend, MySQL, phpMyAdmin)
└── .env.example                # Environment variable template
```

## Quick Start with Docker (Recommended)

No XAMPP required. Make sure **Docker Desktop** is running, then from the repository root:

```bash
cp .env.example .env
docker compose up --build
```

Once started:
- **Frontend (React + Vite):** http://localhost:3000
- **Backend API (PHP + Apache):** http://localhost:8080/backend
- **phpMyAdmin:** http://localhost:8081 (server: `db`, user: `root`, password: `rootpassword`)

MySQL automatically creates `warehouse_db` and imports [`database/schema.sql`](database/schema.sql) on first startup.

To stop the stack:

```bash
docker compose down
```

*(Add `-v` if you want to wipe the database volume and re-import `schema.sql` from scratch.)*

## Local Frontend Development (Optional)

If you prefer running Vite natively outside Docker while keeping the backend & MySQL in Docker:

```bash
docker compose up -d db backend phpmyadmin
cd frontend
npm install
npm run dev
```

## Security Implementation (AES-256-GCM)

- **Target Fields:** `license_number` and `contact_no` in the `drivers` table are encrypted at rest.
- **Algorithm:** AES-256-GCM (`ciphertext::iv::tag` encoded in Base64).
- **Key Management:** Configured via `ENCRYPTION_KEY_HEX` in `.env` (read by `backend/config.php`).

## Core API Endpoints

| Method | Endpoint | Action |
| :--- | :--- | :--- |
| `POST` | `/backend/auth/register` | Register a new manager account |
| `POST` | `/backend/auth/login` | Authenticate manager session |
| `GET` / `POST` | `/backend/auth/profile` | Fetch or update manager profile & avatar |
| `GET` | `/backend/warehouses` | List warehouses |
| `GET` / `POST` / `PATCH` | `/backend/drivers` | List, create, or update drivers |
| `GET` / `PATCH` | `/backend/shipments` | List shipments or update status |
| `POST` | `/backend/quick_setup` | Create warehouse, driver, and shipment together |
| `GET` / `DELETE` | `/backend/activities` | List or clear activity logs |
| `GET` | `/backend/activities/stats` | Fetch dashboard counts |
| `GET` | `/backend/backlog` | List system backlog tasks |
