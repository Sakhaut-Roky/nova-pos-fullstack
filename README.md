# 🚀 NovaPOS - Enterprise Full-Stack SaaS Platform

[![React](https://img.shields.io/badge/Frontend-React_18_v18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Build_Tool-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Node.js](https://img.shields.io/badge/Backend-Node.js_Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Django](https://img.shields.io/badge/API_Engine-Django_REST-092E20?style=for-the-badge&logo=django&logoColor=white)](https://www.djangoproject.com)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL_16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Redis](https://img.shields.io/badge/Cache-Redis_7-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io)
[![Docker](https://img.shields.io/badge/Container-Docker_Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

NovaPOS is a state-of-the-art, high-performance Point-of-Sale (POS) and Enterprise Management SaaS platform engineered with React, Node.js Express, Django REST Framework, PostgreSQL, Redis, and IndexedDB (`Dexie.js`) for seamless offline resilience.

---

## 🏗 System Architecture

```mermaid
graph TD
    Client["💻 React 18 POS Client<br/>(Vite + Tailwind CSS + Dexie IndexedDB)"]
    
    subgraph Services ["Backend Services & Infrastructure"]
        Express["⚡ Express API Server<br/>(Port 5000)"]
        Django["🐍 Django REST Engine<br/>(Port 8000 + Gunicorn)"]
        Redis["🔴 Redis Cache & Broker<br/>(Port 6379)"]
        Celery["⚡ Celery Async Workers"]
        DB[(🐘 PostgreSQL 16 DB)]
    end

    Client -->|Local Caching & Offline DB| Client
    Client -->|Auth, Tasks & REST APIs| Express
    Client -->|Inventory & Analytics API| Django
    Express --> DB
    Django --> DB
    Django --> Redis
    Celery --> Redis
    Celery --> DB
```

---

## ✨ Key Features & Capabilities

* **📊 Executive Analytics Dashboard**: Real-time sales velocity graphs, revenue KPIs, average ticket sizing, and session auth inspection.
* **🛒 POS Terminal**: Product search by SKU/barcode, category filtering, cart management, instant receipt modal, and hardware status indicator.
* **📦 Inventory Manager**: Complete stock tracking, low stock alerts, min-threshold warnings, and product catalog management.
* **👥 Customer CRM**: Loyalty points tracker, visit count analytics, purchase total metrics, and member registration.
* **⚡ Dual Backend Architecture**:
  * **Node.js Express (Port 5000)**: Rapid REST APIs for tasks, user auth sessions, and live metrics.
  * **Django Gunicorn API (Port 8000)**: Enterprise catalog engine with Celery background workers.
* **🌐 Offline-First Resilience**: IndexedDB offline caching (`Dexie.js`) ensures zero downtime during network outages.

---

## 🛠️ Technology Stack

| Component | Technologies & Libraries |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, Lucide Icons, Dexie.js (IndexedDB), Zustand, Axios |
| **Express Backend** | Node.js, Express, JWT Authentication, Bcrypt Password Hashing |
| **Django Backend** | Python 3.11, Django REST Framework, Celery, Gunicorn |
| **Database & Cache** | PostgreSQL 16, Redis 7 |
| **Containerization** | Docker, Docker Compose, Nginx |

---

## 📁 Repository Structure

```text
nova-pos-fullstack/
├── client/                 # React 18 + Vite POS Frontend
│   ├── src/
│   │   ├── components/    # POS, Inventory, Dashboard, CRM Components
│   │   ├── context/       # Auth & State Contexts
│   │   ├── hooks/         # Barcode Scanner & Custom Hooks
│   │   └── services/      # Sync & Printing Services
├── server/                 # Node.js Express API Server
│   ├── index.js           # Express REST endpoints & auth
│   └── tasks.json         # Tasks persistence store
├── backend/                # Django REST API Engine
│   ├── apps/              # Analytics, IAM, Inventory, POS, Tenants
│   ├── config/            # Django WSGI/ASGI Settings
│   └── Dockerfile
├── docker-compose.yml      # Orchestration for DB, Redis, Django, Express & Nginx
├── package.json            # Root workspace scripts & concurrency runner
└── README.md
```

---

## 🚀 Quick Start Guide

### Prerequisites
* [Node.js](https://nodejs.org/) (v18 or higher)
* [Git](https://git-scm.com/)

### 1. Installation
Clone the repository and install all dependencies:

```bash
git clone https://github.com/Sakhaut-Roky/nova-pos-fullstack.git
cd nova-pos-fullstack
npm run install:all
```

### 2. Running in Development Mode
Start both frontend and backend concurrently:

```bash
npm run dev
```

* 💻 **Frontend POS Application**: `http://localhost:5173`
* ⚡ **Express Sync Server**: `http://localhost:5000`
* 🐍 **Django REST API**: `http://localhost:8000`

---

## 🔒 Security Best Practices

* Passwords hashed using **Bcrypt** (cost factor 10).
* Bearer tokens verified via **HS256 JWT** signatures.
* Configurable CORS headers & sanitized database queries.
* Secrets stored strictly in environment variables (`.env`).

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

