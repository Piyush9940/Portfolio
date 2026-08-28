# Production-Ready Full-Stack Personal Portfolio Platform for Piyush Kumar Singh

A dynamic, database-driven personal portfolio platform and secure Admin CMS built for **Piyush Kumar Singh** (Full Stack Developer | Backend Specialist | AI & Scalable Systems).

This platform enables continuous content management—allowing the portfolio owner to manage projects, skills, achievements, hackathons, experience, blogs, research, and future sections without modifying frontend source code.

---

## ⚡ Core Highlights

- **Dynamic Database-Driven Architecture**: Powered by Node.js, Express, MongoDB, and Mongoose.
- **Secure Admin CMS Dashboard (`/admin`)**: Password-protected interface with JWT authentication, file uploads, message inbox, and drag-and-drop homepage section reordering.
- **Authentic Data Seeding**: Populated strictly with Piyush Kumar Singh's resume data (HawkHacks 2025 winner, AI Quisition winner, Team Technovative Lead, Smart Traffic Monitoring, Urban Report RAG Platform, AI Healthcare Platform).
- **Modern Developer & AI Aesthetics**: Dark charcoal background (`#090d16`), glowing electric cyan/indigo accents, glassmorphic cards, responsive fluid layout (320px to 1920px).
- **System-Level Engineering Focus**: Demonstrates backend REST API architecture, WebSockets (Socket.io), computer vision (PyTorch), RAG pipelines, and Agentic AI integrations.
- **SEO & Performance Optimized**: Semantic HTML5, meta tags, OpenGraph, Twitter Cards, `sitemap.xml`, `robots.txt`, and zero heavy frontend dependencies.

---

## 🛠️ Tech Stack

### Frontend
- **HTML5 & CSS3** (Vanilla CSS with CSS Custom Properties & Glassmorphism)
- **Vanilla JavaScript (ES6+)**
- **Bootstrap 5 & Bootstrap Icons**
- **Fetch API Client**

### Backend
- **Node.js & Express.js** (Clean Layered Architecture)
- **MongoDB & Mongoose ORM**
- **JWT & bcryptjs Authentication**
- **Helmet, CORS, Rate-Limiting & Multer Uploads**

---

## 📁 Repository Structure

```
job/
├── backend/
│   ├── src/
│   │   ├── config/          # DB connection & Security configs
│   │   ├── controllers/     # Controllers for all REST resources
│   │   ├── middleware/      # Auth JWT, Multer uploads, Error handling
│   │   ├── models/          # 20 Mongoose schemas (Profile, Project, Skill, etc.)
│   │   ├── routes/          # REST API endpoints (/api/*)
│   │   ├── services/        # Storage service abstraction
│   │   ├── utils/           # ApiError & asyncWrapper utilities
│   │   ├── app.js           # Express app setup & route mounting
│   │   └── server.js        # Server listener
│   ├── seed/
│   │   └── seed.js          # DB Seeding script using resume truth
│   ├── uploads/             # Local file & resume storage
│   ├── .env.example
│   ├── .env
│   └── package.json
├── frontend/
│   ├── css/                 # style.css, responsive.css, animations.css
│   ├── js/                  # api.js, main.js, renderers.js, admin.js, project-details.js
│   ├── index.html           # Public Portfolio SPA
│   ├── project-details.html # Project Deep Dive
│   ├── admin.html           # Admin CMS Dashboard
│   ├── robots.txt
│   └── sitemap.xml
├── package.json             # Root runner
└── README.md
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB** (Running locally on `mongodb://127.0.0.1:27017/piyush_portfolio` or MongoDB Atlas URI)

### 2. Environment Setup
Navigate to the `backend/` folder and create `.env`:
```bash
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/piyush_portfolio
JWT_SECRET=piyush_super_secret_jwt_key_2026_secure
JWT_EXPIRES_IN=7d
ADMIN_NAME=Piyush Kumar Singh
ADMIN_EMAIL=piyushm232103@gmail.com
ADMIN_PASSWORD=Admin@Piyush2026
CLIENT_URL=http://localhost:5000
STORAGE_PROVIDER=local
```

### 3. Install Dependencies
From the root workspace directory:
```bash
npm run seed  # Installs backend packages and seeds database
```
Or manually in `backend/`:
```bash
cd backend
npm install
```

### 4. Seed Database
Run the seed script to populate MongoDB with authentic resume data:
```bash
npm run seed
```

### 5. Start Application
```bash
npm start
```
Open your browser:
- **Public Portfolio**: `http://localhost:5000`
- **Admin CMS**: `http://localhost:5000/admin`
  - **Email**: `piyushm232103@gmail.com`
  - **Password**: `Admin@Piyush2026`

---

## 🔌 REST API Documentation

| HTTP Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/profile` | Retrieve personal bio & links | No |
| `PUT` | `/api/profile` | Update personal profile | Yes (JWT) |
| `GET` | `/api/sections` | Get homepage section order & visibility | No |
| `PUT` | `/api/sections/reorder` | Drag-and-drop section reorder | Yes (JWT) |
| `GET` | `/api/projects` | Get all published projects (filterable) | No |
| `GET` | `/api/projects/:slug` | Get project technical details | No |
| `POST` | `/api/projects` | Create a new project | Yes (JWT) |
| `PUT` | `/api/projects/:id` | Edit project details | Yes (JWT) |
| `DELETE` | `/api/projects/:id` | Remove project | Yes (JWT) |
| `GET` | `/api/skills` | Retrieve skills by category | No |
| `POST` | `/api/contact` | Submit contact form message | No |
| `GET` | `/api/contact/admin/all` | View all contact messages | Yes (JWT) |
| `POST` | `/api/upload/resume` | Upload new PDF resume | Yes (JWT) |
| `POST` | `/api/auth/login` | Admin authentication login | No |

---

## 🌐 Production Deployment Guide

### Option 1: Monolithic Node.js Deployment (Render / Railway / DigitalOcean)
1. Push repository to GitHub.
2. Deploy backend service on Render/Railway. Set Build Command: `cd backend && npm install` and Start Command: `node backend/src/server.js`.
3. Set environment variables (`MONGODB_URI` pointing to MongoDB Atlas, `JWT_SECRET`).
4. Server will automatically serve static frontend files on port 80/443.

### Option 2: Decoupled Deployment
- **Backend API**: Hosted on Render/Railway.
- **Frontend SPA**: Hosted on Vercel/Netlify. Set `API_BASE_URL` in `frontend/js/api.js` to point to production backend domain.
