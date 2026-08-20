# Migrant Mitra AI – Smart Migrant Labor Welfare & Skill Mapping Platform

> AI-powered platform for interstate migrant workers in Gujarat — built with React, Node.js, and IBM Granite (watsonx.ai)

## 🌟 Project Overview

Migrant Mitra AI is a full-stack welfare and safety platform for migrant workers in Gujarat's construction, textile, and diamond-polishing sectors. It uses IBM Granite LLM for intelligent skill extraction, scheme eligibility analysis, wage fairness monitoring, and grievance classification.

## 📁 Project Structure

```
migrant-mitra/
├── backend/                     # Node.js + Express API
│   ├── src/
│   │   ├── server.js            # Main Express server
│   │   ├── data/
│   │   │   ├── workers.js       # 30 sample worker records
│   │   │   ├── schemes.js       # 8 welfare scheme definitions
│   │   │   ├── wageData.js      # 15 wage reports + benchmarks
│   │   │   └── grievances.js    # 12 sample grievances
│   │   ├── routes/
│   │   │   ├── workers.js       # Worker CRUD + registration
│   │   │   ├── schemes.js       # Scheme listing + eligibility
│   │   │   ├── wages.js         # Wage analysis + benchmarks
│   │   │   ├── grievances.js    # Grievance CRUD + status
│   │   │   └── dashboard.js     # Admin stats + AI Q&A
│   │   └── services/
│   │       └── graniteService.js  # IBM Granite AI service module
│   ├── .env.example
│   └── package.json
│
└── frontend/                    # React + TypeScript + Vite
    ├── src/
    │   ├── App.tsx              # Router + layout
    │   ├── index.css            # Global styles
    │   ├── context/
    │   │   └── AppContext.tsx   # User session context
    │   ├── services/
    │   │   └── api.ts           # Axios API service
    │   ├── types/
    │   │   └── index.ts         # TypeScript types
    │   ├── components/
    │   │   ├── Navbar.tsx       # Navigation bar
    │   │   ├── ChatbotWidget.tsx # Mitra Sahayak AI chatbot
    │   │   └── Footer.tsx
    │   └── pages/
    │       ├── Landing.tsx      # Landing page
    │       ├── Login.tsx        # Role selection login
    │       ├── WorkerDashboard.tsx
    │       ├── WorkerProfile.tsx      # Skill registration
    │       ├── WelfareEligibility.tsx # Scheme finder
    │       ├── WageFairness.tsx       # Wage check
    │       ├── GrievanceReport.tsx    # File complaint
    │       ├── GrievanceTracking.tsx  # Track complaints
    │       ├── AdminDashboard.tsx     # Officer dashboard
    │       ├── WorkerMap.tsx          # Gujarat map
    │       └── HelpPage.tsx           # Help & support
    ├── package.json
    └── vite.config.ts
```

## 🚀 How to Run Locally

### Prerequisites
- Node.js v18+
- npm v9+

### 1. Install Backend Dependencies
```bash
cd migrant-mitra/backend
npm install
```

### 2. Set Up Backend Environment
```bash
cp .env.example .env
# Edit .env with your IBM watsonx.ai credentials (optional — demo works without them)
```

### 3. Start Backend Server
```bash
npm run dev   # starts on http://localhost:5000
```

### 4. Install Frontend Dependencies
```bash
cd migrant-mitra/frontend
npm install
```

### 5. Start Frontend Dev Server
```bash
npm run dev   # starts on http://localhost:5173
```

### 6. Open in Browser
Go to: **http://localhost:5173**

---

## 🔑 Demo Login Roles

| Role | Name | Access |
|------|------|--------|
| 👷 Migrant Worker | Ramesh Kumar | Worker dashboard, profile, welfare, wages, grievances |
| 🏛️ Labour Officer | Priya Shah | Admin dashboard, all grievances, worker map, analytics |
| 🤝 NGO Helpdesk | Swati Mehta | Worker support, grievance filing and tracking |
| 🏭 Employer | Rajesh Patel | Wage reports, compliance view |

> **No real authentication is used.** Click any role on the login page for instant demo access.

---

## 🤖 IBM watsonx.ai Credentials

To enable **real IBM Granite AI** (instead of intelligent mock responses):

1. Create an IBM Cloud account at https://cloud.ibm.com
2. Enable **watsonx.ai** service
3. Get your API key and Project ID
4. Edit `migrant-mitra/backend/.env`:

```env
WATSONX_API_KEY=your_actual_ibm_cloud_api_key
WATSONX_PROJECT_ID=your_watsonx_project_id
WATSONX_URL=https://us-south.ml.cloud.ibm.com
GRANITE_MODEL_ID=ibm/granite-13b-instruct-v2
USE_MOCK_AI=false
```

5. Restart the backend server

**When `USE_MOCK_AI=true` (default):** All AI features work with realistic mock responses — perfect for demo.

### IBM Granite Functions (in `graniteService.js`)
| Function | Description |
|----------|-------------|
| `extractWorkerSkills(text, sector)` | Extract & normalize skills from free text |
| `checkSchemeEligibility(profile, schemes)` | Eligibility analysis |
| `analyzeWageFairness(report, benchmarks)` | Wage comparison + explanation |
| `classifyGrievance(text, category)` | Urgency + risk classification |
| `answerDashboardQuestion(question, data)` | Dashboard AI Q&A |

---

## ✅ Main Features Completed

### Module 1: Migrant Skill & Location Mapping
- ✅ Worker onboarding form with all required fields
- ✅ IBM Granite skill extraction from free text
- ✅ 30 sample worker profiles (UP, Bihar, Odisha, Rajasthan, MP, Maharashtra)
- ✅ Gujarat map with sector-colored markers (Leaflet + OpenStreetMap)
- ✅ Privacy: anonymized IDs, no exact addresses in public view

### Module 2: Welfare Scheme Eligibility Agent
- ✅ 8 welfare schemes (e-Shram, BOCW, Ayushman Bharat, PMSBY, PDS, Maternity, PMKVY, Labour Helpline)
- ✅ AI eligibility checker with Eligible/Possibly Eligible/Not Eligible results
- ✅ Step-by-step guidance, documents list, contact info
- ✅ Language switcher (English, Hindi, Gujarati, Hinglish)
- ✅ Disclaimer banner on eligibility results

### Module 3: Wage Fairness Monitoring Agent
- ✅ Wage report form with all fields
- ✅ Fair wage benchmarks for 5 sectors × 5 districts
- ✅ Status: Fair / Below Fair Range / Potential Wage Exploitation
- ✅ IBM Granite explanation in simple language
- ✅ District-wise wage comparison chart (Recharts)
- ✅ 15 sample wage reports

### Module 4: Grievance & Safety Reporting Agent
- ✅ All 8 grievance categories with radio card selection
- ✅ Anonymous reporting (identity hidden from officer view)
- ✅ IBM Granite classification: urgency score, risk factors, suggested actions
- ✅ Auto-routing to Critical Alerts queue
- ✅ Ticket ID system (GM-2026-XXXX)
- ✅ Status tracker: Submitted → Under Review → Assigned → Resolved
- ✅ 12 sample grievances including forced labor and harassment cases

### Module 5: Labor Welfare Dashboard
- ✅ Full admin dashboard with 8 stat cards
- ✅ Workers by sector (bar chart)
- ✅ Home state distribution (pie chart)
- ✅ Grievances over time (line chart)
- ✅ Workers by district (horizontal bar)
- ✅ Scheme enrollment progress bars
- ✅ Recent grievances table with risk badges
- ✅ Workers needing assistance table
- ✅ AI Dashboard Assistant with preset questions

### Platform Features
- ✅ Role-based demo login (4 roles)
- ✅ Mitra Sahayak AI chatbot widget
- ✅ Multilingual support UI (EN/HI/GU/Hinglish)
- ✅ Voice input UI placeholders
- ✅ Toast notifications
- ✅ Responsive design (mobile-friendly)
- ✅ Emergency helpline prominent display
- ✅ Privacy protection (anonymized analytics)
- ✅ Responsible AI disclaimers throughout

---

## 🔄 Replacing Mock Database with Real Storage

### IBM Cloudant
```javascript
// Replace in each route file:
const { workersDb } = require('../data/workers');
// With IBM Cloudant:
const Cloudant = require('@cloudant/cloudant');
const cloudant = Cloudant({ url: process.env.CLOUDANT_URL, plugins: 'promises' });
const db = cloudant.db.use('workers');
```

### PostgreSQL
```javascript
// Replace in-memory arrays with:
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
```

---

## 🌐 IBM Cloud Deployment

### Frontend (IBM Cloud Static Web Apps / Code Engine)
```bash
cd frontend
npm run build   # creates dist/ folder
# Deploy dist/ to IBM Cloud Static Web Apps or Code Engine
```

### Backend (IBM Cloud Code Engine / Container Apps)
```bash
# Add Dockerfile and deploy to IBM Cloud Code Engine
# Set all environment variables in Code Engine app configuration
```

---

## ⚙️ API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/workers` | List workers (anonymized) |
| POST | `/api/workers` | Register worker + AI skills |
| GET | `/api/workers/stats` | Worker statistics |
| GET | `/api/schemes` | List welfare schemes |
| POST | `/api/schemes/check-eligibility` | AI eligibility check |
| GET | `/api/wages/benchmarks` | Fair wage benchmarks |
| POST | `/api/wages/analyze` | Wage fairness analysis |
| GET | `/api/grievances` | List grievances |
| POST | `/api/grievances` | Submit grievance + AI classification |
| PATCH | `/api/grievances/:id/status` | Update status |
| GET | `/api/dashboard/summary` | Dashboard statistics |
| POST | `/api/dashboard/ask` | AI dashboard Q&A |

---

## 🔒 Privacy & Responsible AI

- Exact worker locations never shared publicly
- Phone numbers masked (XXXXXXXX##)
- Anonymous grievances hide identity from officer view
- All AI outputs labeled as "AI-assisted guidance"
- No legal conclusions — only "potential concern" language
- Data consent required before worker registration

---

*This prototype supports welfare access and does not replace official government verification.*
*IBM Granite AI recommendations are guidance only.*
# IBM-Project
