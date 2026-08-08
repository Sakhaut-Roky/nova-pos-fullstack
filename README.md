# 🚀 NovaPOS - Enterprise Full-Stack SaaS Platform

NovaPOS is a modern, high-performance Point-of-Sale (POS) and Enterprise Management SaaS platform built with React, Node.js Express, Django REST Framework, PostgreSQL, and IndexedDB for offline resilience.

---

## ✨ Features Overview

* **📊 Executive Analytics Dashboard**: Real-time sales velocity graphs, revenue KPIs, average ticket sizing, and session auth inspection.
* **🛒 POS Terminal**: Product search by SKU/barcode, category filtering, cart management, instant receipt generation modal, and hardware status indicator.
* **📦 Inventory Manager**: Complete stock tracking, low stock alerts, min-threshold warnings, and new product creation.
* **👥 Customer CRM**: Member loyalty points tracker, visit count analytics, purchase total metrics, and member registration.
* **⚡ Dual Backend Architecture**:
  * **Node.js Express (Port 5000)**: Rapid REST APIs for tasks, auth sessions, and live metrics.
  * **Django Gunicorn API (Port 8000)**: Product catalog engine with Celery background workers.
* **🌐 Offline-First Resilience**: IndexedDB offline caching (`Dexie.js`) ensures zero downtime during network outages.

---

## 🛠️ Technology Stack

| Component | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, Lucide Icons, Dexie.js (IndexedDB), Zustand |
| **Express Backend** | Node.js, Express, JWT Authentication, Bcrypt Password Hashing |
| **Django Backend** | Python 3.11, Django REST Framework, Celery, Gunicorn |
| **Database & Cache** | PostgreSQL 16, Redis 7 |
| **Containerization** | Docker, Docker Compose |

---

## 🚀 Quick Start Guide

### Prerequisites
* [Node.js](https://nodejs.org/) (v18 or higher)
* [Git](https://git-scm.com/)

### 1. Installation
Clone the repository and install all dependencies for both client and server:

```bash
git clone https://github.com/YOUR_USERNAME/nova-pos-fullstack.git
cd nova-pos-fullstack
npm run install:all
```

### 2. Running in Development Mode
Start both client and server concurrently:

```bash
npm run dev
```

* **Frontend UI**: `http://localhost:3000`
* **Express API**: `http://localhost:5000`
* **Django API**: `http://localhost:8000`

---

## 🔒 Security Best Practices

* Passwords hashed using **Bcrypt** (cost factor 10).
* Bearer tokens verified via **HS256 JWT** signatures.
* Secrets stored strictly in environment variables (`.env`).

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.
