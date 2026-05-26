# 🍀 EcoTrack: Full-Stack Weather & Atmospheric Quality Dashboard

EcoTrack is a premium, modern full-stack dashboard designed to monitor current weather metrics alongside rich Air Quality Indexes (AQI) and individual pollutant concentrations.

Equipped with a **dynamic visual fluid canvas** that dynamically changes color themes based on the severity of the air quality, EcoTrack satisfies full-stack cloud and DevOps deployment specifications by incorporating server-side key hiding, dual-mode fallback resilience, strict Docker containerization, and multi-service orchestration.

---

## 📸 Key Features

1. **Location Search & Analytics:** Real-time city search bar paired with dynamic search tags and visual histories saved in local cache.
2. **Current Weather Overview:** Visual temperature reads, conditions text, responsive icons, wind directions/speeds, humidity indices, barometric pressures, and perceived feels-like estimates.
3. **Atmospheric Quality (AQI) Slider Gauge:** Visual pointer pin floating across standard EPA AQI brackets (1: Good, 2: Moderate, 3: Sensitive, 4: Poor, 5: Severe, 6: Hazardous) to present relative safety categories.
4. **Curated Chemical Breakdown:** A structured read of core air pollutants ($PM_{2.5}$, $PM_{10}$, $NO_2$, $CO$, $O_3$, $SO_2$) with color-coded severity indicator dots.
5. **Interactive Health Advisory Banner:** Actions-based advice (natural ventilation guidelines, strenuous training limits, particulate mask requirements like N95) tailored dynamically to the city's AQI.
6. **Dual-Mode Backend Engine:**
   - **Live Mode:** Hooks up securely to WeatherAPI.com using backend environmental parameters.
   - **Mock Fallback Mode:** Operates zero-config out of the box! If no API key is specified, a deterministic data generator creates highly realistic profiles for any queried city.

---

## 🛠️ Architecture & Folder Structure

```text
/ (Workspace Root)
├── backend/
│   ├── src/
│   │   ├── data/mockData.js   # Generates realistic mock profiles (Reykjavik, Beijing, London...)
│   │   └── server.js          # Express server with city routing & live mapping
│   ├── .env                   # Local backend configuration
│   ├── .env.example           # Environmental template
│   ├── package.json           # Express, CORS, and Dotenv manifests
│   └── Dockerfile             # Node Alpine container manifest
├── frontend/
│   ├── src/
│   │   ├── components/        # CitySearch, WeatherOverview, AqiPanel, InfoBanner components
│   │   ├── App.jsx            # Main app shell & dynamic HSL theme binding
│   │   ├── App.css            # Cleared config file
│   │   ├── index.css          # Visual design system (HSL tokens, glassmorphism, animations)
│   │   └── main.jsx           # React app mount
│   ├── index.html             # SEO headers & custom leaf SVG favicon
│   ├── package.json           # React, Vite, and Lucide-React manifests
│   └── Dockerfile             # Two-stage build served on lightweight Nginx
├── docker-compose.yml         # Container Orchestration
└── README.md                  # Operational Manual
```

---

## 🚀 Running Locally (Without Docker)

You can launch both services locally on your machine.

### Prerequisites
- [Node.js](https://nodejs.org/) (Version 18+ recommended)
- [npm](https://www.npmjs.com/)

### Step 1: Fire up the Backend
1. Open your terminal and navigate to the `/backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Edit the `.env` file to add a live API key from [WeatherAPI.com](https://www.weatherapi.com/):
   ```ini
   PORT=5000
   WEATHER_API_KEY=YOUR_API_KEY_HERE
   ```
   *Note: If you leave `WEATHER_API_KEY` as is or empty, EcoTrack will automatically enable **Mock Mode** using deterministic, high-fidelity mock data!*
4. Run the development server:
   ```bash
   npm run dev
   ```
   The backend API will start at: `http://localhost:5000`

### Step 2: Fire up the Frontend
1. Open a new terminal window and navigate to the `/frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
4. Click the link in your terminal to open the UI! (Usually `http://localhost:5173`)

---

## 🐳 Running with Docker (Multi-Container Orchestration)

To spin up the entire microservice architecture inside isolated container systems:

1. Make sure [Docker Desktop](https://www.docker.com/products/docker-desktop/) is installed and running.
2. From the **project root directory** (where `docker-compose.yml` is located), execute:
   ```bash
   docker-compose up --build
   ```
3. Open your browser and navigate to:
   - **Frontend UI:** `http://localhost:3000`
   - **Backend API:** `http://localhost:5000/api/health`

---

## ☁️ Why This is Ready for Cloud & DevOps

This architecture is optimized specifically to address core DevOps and deployment requirements:
1. **Separation of Concerns:** Static React bundles can be served incredibly fast via Content Delivery Networks (CDNs) or Nginx on static cloud buckets, while Express API queries are hosted on autoscaling serverless computes (AWS ECS, Google Cloud Run, Azure Container Apps).
2. **Environment Variables Security:** API keys are never visible to client browsers. They stay isolated inside the backend compute environment, allowing you to mount keys safely via cloud-managed Secret Managers.
3. **Optimized Build Pipelines:** The React Dockerfile uses a **two-stage build**. The Node.js compiler environment is discarded in stage two, copying only compiled, static HTML/CSS/JS assets onto a lightweight Nginx web server, reducing container sizes by over 90% and hardening the execution boundary.
