# POZHIL — Environmental Conservation & Sustainable Development Platform

POZHIL is a modern, professional, and responsive web platform for an environmental conservation organization based in Tamil Nadu, India. 

The platform communicates POZHIL's core missions: ecological restoration, native tree afforestation, traditional water body (Oorani) rejuvenation, biodiversity preservation, plastic waste diversion, and community empowerment.

---

## 🌟 Key Features

### 🌿 Public Impact Platform
- **Hero & Branding**: Distinct POZHIL visual identity using Deep Forest Green (`#1b4332`), Natural Green (`#52b788`), Earth Beige (`#fefae0`), and Water Blue (`#1d3557`).
- **Dynamic Impact Statistics**: Database-driven, animated counter widgets with verified record indicators.
- **Interactive Tamil Nadu Impact Map**: Integrated **Leaflet.js + OpenStreetMap** map showing project coordinates, category badges, and popups.
- **Before / After Comparison Slider**: Interactive visual slider illustrating site transformation before and after ecological restoration.
- **Our Work Domains**: 9 dedicated focus areas (Tree Plantation, Water Conservation, Biodiversity, Waste Management, Sustainable Agriculture, Climate Action, Renewable Energy, Environmental Education).
- **Projects Showcase & Detail Pages**: Comprehensive project views featuring problem statements, action approaches, field updates timeline, and location maps.
- **Impact Dashboard**: Data visualization charts powered by **Chart.js** displaying yearly project growth, volunteer mobilization trends, and domain allocations.
- **Events & Registration**: Event calendar with interactive registration modal storing participant details in the database.
- **Volunteer Application**: Detailed volunteer onboarding form capturing District, Taluk, Pincode, Area of Interest, and Motivation.
- **CSR & Institutional Partnerships**: Form for corporates, educational institutions, and government bodies to initiate sustainability collaborations.
- **Donation Platform**: 3-step donation flow (Amount Selection, Donor Details, Razorpay/Cashfree-ready digital receipt issuance).
- **Membership Workflow**: Transparent membership application with admin review process.
- **Media Gallery**: Masonry grid with category filter tabs and interactive Lightbox view.
- **Contact Desk**: Office details and message submission system.

### 🔒 Protected Admin Panel (`/admin`)
- **JWT Authenticated Portal**: Separate protected admin login (`admin@pozhil.org` / `admin123`).
- **Dashboard Overview**: Summary stats for Total Projects, Volunteers, Members, Donations, CSR Enquiries, and Messages.
- **Project Management**: Create, edit, publish/unpublish, and delete conservation projects.
- **Volunteer & Member Approval Workflow**: Manage volunteer leads and review membership applications.
- **Donation Audit Log**: View digital transaction records, amounts, and receipt numbers.
- **Impact Metrics Manager**: Edit dynamic homepage and dashboard counters.

---

## 🛠️ Technology Stack

- **Frontend**: React.js, Tailwind CSS v4, Framer Motion, Lucide React Icons, Leaflet.js, Chart.js, React Router v6
- **Backend**: Python 3.14+, Flask REST API, Flask-CORS, PyJWT, Werkzeug Security (password hashing)
- **Database**: MySQL schema (`database/database.sql`) + auto-initializing SQLite local fallback (`backend/pozhil.db`)

---

## 📁 Repository Structure

```text
pozhil/
├── frontend/                 # React + Vite + Tailwind CSS Application
│   ├── src/
│   │   ├── components/       # Reusable UI (Navbar, Footer, LeafletMap, BeforeAfterSlider, etc.)
│   │   ├── pages/            # Page Views (Home, About, Projects, Impact, Donate, Admin, etc.)
│   │   ├── services/         # API Service Client (api.js)
│   │   ├── App.jsx           # Routing Setup
│   │   ├── main.jsx          # App Entrypoint
│   │   └── index.css         # Custom Design System Tokens
│   ├── package.json
│   └── vite.config.js
│
├── backend/                  # Flask REST API Server
│   ├── app.py                # Main Flask Application & API Routes
│   ├── config.py             # Server & DB Configuration
│   ├── db_helper.py          # Database Connection & Auto-Initializer
│   ├── requirements.txt      # Python Dependencies
│   └── pozhil.db             # Local SQLite Database (auto-generated)
│
├── database/
│   └── database.sql          # Full MySQL Schema & Seed Data Script
│
├── .env.example              # Environment Variables Template
└── README.md                 # Documentation
```

---

## 🚀 Getting Started

### 1. Backend Setup (Flask REST API)

```bash
cd backend

# Install Python requirements
pip install -r requirements.txt

# Start Flask server
python app.py
```
*The Flask REST API will start at `http://localhost:5000/api`.*

### 2. Frontend Setup (React + Vite)

```bash
cd frontend

# Install Dependencies
npm install

# Start Development Server
npm run dev
```
*The React Frontend will be available at `http://localhost:5173`.*

---

## 🔑 Default Admin Credentials

- **URL**: `http://localhost:5173/admin/login`
- **Email**: `admin@pozhil.org`
- **Password**: `admin123`

---

## 🌐 Cloud Deployment Guide

- **Frontend**: Deploy `frontend/` to **Vercel** or **Netlify**. Set environment variable `VITE_API_BASE_URL=https://your-backend-domain.com/api`.
- **Backend**: Deploy `backend/` to **Render** or **Railway**. Set `DB_TYPE=mysql` and supply MySQL connection string.
- **Database**: Import `database/database.sql` into **Cloud MySQL** (e.g. PlanetScale, Aiven, or AWS RDS).

---

## 📜 License & Ownership

© POZHIL Environmental Conservation Organization. All Rights Reserved.
