import React, { useState } from "react";
import { Wind, Droplets, Compass, Thermometer, Gauge, ShieldAlert } from "lucide-react";

export default function WeatherOverview({ data }) {
  const [useFahrenheit, setUseFahrenheit] = useState(false);

  if (!data) return null;

  const {
    city,
    country,
    temp_c,
    temp_f,
    condition,
    humidity,
    wind_kph,
    wind_dir,
    pressure_mb,
    mode,
    warning
  } = data;

  // WeatherAPI returns protocol-relative URLs (e.g. "//cdn.weatherapi.com/..."). Secure it.
  const secureIconUrl = condition.icon.startsWith("//")
    ? `https:${condition.icon}`
    : condition.icon;

  // Approximate feels-like (using wind/humidity index approximation or matching temp for simple dashboard)
  const feelsLikeC = Math.round((temp_c - (wind_kph / 15)) * 10) / 10;
  const feelsLikeF = Math.round((temp_f - (wind_kph / 9.3)) * 10) / 10;

  return (
    <div className="glass-card weather-card">
      <div>
        {/* Header - City & Connection Type */}
        <div className="weather-header">
          <div>
            <h2 className="location-name font-display">{city}</h2>
            <div className="location-country">{country}</div>
          </div>
          <span className={`weather-badge ${mode === "live" ? "live" : "mock"}`} id="api-connection-badge">
            {mode === "live" ? "📡 Live API" : "📦 Mock Mode"}
          </span>
        </div>

        {/* Live Warning Notification Banner if API failed over */}
        {warning && (
          <div className="warning-pill" style={{ marginBottom: "1rem" }}>
            <ShieldAlert className="warning-icon" />
            <span>{warning}</span>
          </div>
        )}

        {/* Main Temperature and Conditions */}
        <div className="main-temp-section">
          <div className="temp-num-container">
            <span className="temp-large">
              {useFahrenheit ? Math.round(temp_f) : Math.round(temp_c)}
            </span>
            <span className="temp-degree-symbol">
              °{useFahrenheit ? "F" : "C"}
            </span>
          </div>

          <div className="condition-display">
            <img
              src={secureIconUrl}
              alt={condition.text}
              className="weather-icon-img"
              onError={(e) => {
                // simple SVG fallback if image fails to load
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2'%3E%3Cpath d='M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41'/%3E%3C/svg%3E";
              }}
            />
            <span className="condition-text">{condition.text}</span>
          </div>
        </div>
      </div>

      {/* Metric Units Switcher & Stat Grid */}
      <div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "0.75rem" }}>
          <button
            type="button"
            className="tag-btn"
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              padding: "0.25rem 0.5rem"
            }}
            onClick={() => setUseFahrenheit(!useFahrenheit)}
          >
            Switch to °{useFahrenheit ? "C" : "F"}
          </button>
        </div>

        <div className="stats-subgrid">
          {/* Feels Like */}
          <div className="stat-box">
            <Thermometer className="stat-icon" />
            <div className="stat-info">
              <span className="stat-label">Feels Like</span>
              <span className="stat-value">
                {useFahrenheit ? `${Math.round(feelsLikeF)}°F` : `${Math.round(feelsLikeC)}°C`}
              </span>
            </div>
          </div>

          {/* Wind */}
          <div className="stat-box">
            <Wind className="stat-icon" />
            <div className="stat-info">
              <span className="stat-label">Wind Speed</span>
              <span className="stat-value">{wind_kph} kph</span>
            </div>
          </div>

          {/* Wind Direction */}
          <div className="stat-box">
            <Compass className="stat-icon" />
            <div className="stat-info">
              <span className="stat-label">Wind Direction</span>
              <span className="stat-value">{wind_dir}</span>
            </div>
          </div>

          {/* Humidity */}
          <div className="stat-box">
            <Droplets className="stat-icon" />
            <div className="stat-info">
              <span className="stat-label">Humidity</span>
              <span className="stat-value">{humidity}%</span>
            </div>
          </div>

          {/* Atmospheric Pressure */}
          <div className="stat-box" style={{ gridColumn: "span 2" }}>
            <Gauge className="stat-icon" />
            <div className="stat-info">
              <span className="stat-label">Barometric Pressure</span>
              <span className="stat-value">{pressure_mb} hPa (mbar)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
