import React, { useState, useEffect } from "react";
import { Leaf, Info, RefreshCw, AlertCircle, HelpCircle } from "lucide-react";
import CitySearch from "./components/CitySearch";
import WeatherOverview from "./components/WeatherOverview";
import AqiPanel from "./components/AqiPanel";
import InfoBanner from "./components/InfoBanner";

// Configurable API base endpoint (Vite supports import.meta.env)
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function App() {
  const [activeCity, setActiveCity] = useState("Amritsar");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch weather and AQI details
  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const url = `${API_BASE}/api/weather?city=${encodeURIComponent(city)}`;
      console.log(`[EcoTrack-Frontend] Fetching: ${url}`);
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (response.ok && data.success) {
        setWeatherData(data);
        setActiveCity(data.city);
      } else {
        setError(data.error || `Could not find weather data for "${city}".`);
      }
    } catch (err) {
      console.error("[EcoTrack-Frontend] Network error connecting to backend:", err);
      setError(
        "Could not connect to the backend server. Make sure your Node/Express backend is running on port 5000, or run with Docker Compose."
      );
    } finally {
      setLoading(false);
    }
  };

  // Perform initial load on mount
  useEffect(() => {
    fetchWeather("Amritsar");
  }, []);

  // Sync index.css variables by attaching theme class directly to the root element
  const currentAqi = weatherData?.aqi_us_epa || 1;
  useEffect(() => {
    const rootEl = document.getElementById("root");
    if (rootEl) {
      // Clean existing aqi classes
      rootEl.className = "";
      rootEl.classList.add(`aqi-${currentAqi}`);
    }
  }, [currentAqi]);

  return (
    <>
      {/* Decorative ambient blurred shapes */}
      <div className="ambient-bg-sphere ambient-sphere-1" />
      <div className="ambient-bg-sphere ambient-sphere-2" />

      <main className="app-container" id="ecotrack-app-main">
        {/* Header Section */}
        <header className="app-header">
          <div className="app-branding">
            <Leaf className="logo-icon" />
            <h1 className="app-title font-display">EcoTrack</h1>
          </div>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <span
              className="weather-badge"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.05)",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.25rem"
              }}
            >
              <Info size={12} />
              <span>AQI Dashboard</span>
            </span>
          </div>
        </header>

        {/* Search Panel */}
        <CitySearch onSearch={fetchWeather} activeCity={activeCity} />

        {/* Error States */}
        {error && (
          <div className="glass-card error-card" id="error-card-display">
            <AlertCircle className="error-icon" />
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <p>{error}</p>
              {error.includes("connect") && (
                <div style={{ fontSize: "0.85rem", color: "#94a3b8", display: "flex", flexDirection: "column", gap: "0.25rem", marginTop: "0.25rem" }}>
                  <strong>💡 Setup Guidance:</strong>
                  <span>1. Navigate to the `/backend` folder.</span>
                  <span>2. Run `npm install` and then start the server using `npm run dev`.</span>
                  <span>3. Or use docker-compose: `docker-compose up` at the project root!</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Loading Spinner */}
        {loading ? (
          <div className="glass-card loading-wrapper">
            <div className="spinner" />
            <span className="loading-text">Analyzing atmospheric conditions...</span>
          </div>
        ) : (
          /* Main content panel, rendered when we have weatherData and no active loading */
          !error && weatherData && (
            <>
              {/* Dashboard Panels Grid */}
              <div className="dashboard-grid">
                {/* Current Weather details */}
                <WeatherOverview data={weatherData} />

                {/* AQI rating and pollutant detail lists */}
                <AqiPanel aqi={weatherData.aqi_us_epa} pollutants={weatherData.pollutants} />
              </div>

              {/* Dynamic Health Advisory banner */}
              <InfoBanner aqi={weatherData.aqi_us_epa} />
            </>
          )
        )}

        {/* Footer */}
        <footer className="app-footer">
          <div>
            <strong>EcoTrack Dashboard</strong> • Beautifully combining Weather and Air Quality data.
          </div>
          <div>
            Built with React & Express • Exposes secure backend endpoints suitable for Cloud and containerized deployments.
          </div>
        </footer>
      </main>
    </>
  );
}
