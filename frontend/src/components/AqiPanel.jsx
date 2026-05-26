import React from "react";
import { Eye, ShieldCheck, Activity } from "lucide-react";

export default function AqiPanel({ aqi, pollutants }) {
  // Map standard EPA AQI index (1 to 6) to descriptive texts and ratings
  const aqiCategories = {
    1: { name: "Good", description: "Air is clean; minimal health risks.", emoji: "🟢" },
    2: { name: "Moderate", description: "Acceptable quality; sensitive individuals alert.", emoji: "🟡" },
    3: { name: "Unhealthy for Sensitive Groups", description: "General public not affected; seniors/children caution.", emoji: "🟠" },
    4: { name: "Unhealthy", description: "Everyone may begin to experience health effects.", emoji: "🔴" },
    5: { name: "Very Unhealthy", description: "Health alert: everyone may experience serious effects.", emoji: "🟣" },
    6: { name: "Hazardous", description: "Health warning of emergency conditions; entire population affected.", emoji: "💀" }
  };

  const currentCategory = aqiCategories[aqi] || aqiCategories[1];

  // Helper to map 1-6 AQI to percentage positions for the slider pin
  const pinPositions = {
    1: "8.3%",
    2: "25.0%",
    3: "41.6%",
    4: "58.3%",
    5: "75.0%",
    6: "91.6%"
  };

  const pinLeft = pinPositions[aqi] || "8.3%";

  // Helper to determine single pollutant severity status based on EPA guides
  const getPollutantStatus = (name, value) => {
    switch (name) {
      case "pm2_5":
        if (value <= 12.0) return "good";
        if (value <= 35.4) return "moderate";
        return "poor";
      case "pm10":
        if (value <= 54.0) return "good";
        if (value <= 154.0) return "moderate";
        return "poor";
      case "no2":
        if (value <= 53.0) return "good";
        if (value <= 100.0) return "moderate";
        return "poor";
      case "o3":
        if (value <= 54.0) return "good";
        if (value <= 70.0) return "moderate";
        return "poor";
      case "so2":
        if (value <= 35.0) return "good";
        if (value <= 75.0) return "moderate";
        return "poor";
      default: // Carbon Monoxide co
        if (value <= 400.0) return "good";
        if (value <= 1000.0) return "moderate";
        return "poor";
    }
  };

  return (
    <div className="glass-card aqi-panel">
      {/* Header */}
      <div className="aqi-card-header">
        <h3 className="aqi-card-title">
          <Activity className="aqi-card-title-icon" />
          <span>Atmospheric Quality</span>
        </h3>
      </div>

      {/* Main AQI rating and slider gauge */}
      <div className="aqi-gauge-container">
        <div className="aqi-display-summary">
          <div className="aqi-score-box">
            <div className="aqi-score-num">
              <span>{aqi}</span>
              <span className="aqi-score-total">/6</span>
            </div>
            <span className="aqi-score-desc">EPA Index</span>
          </div>

          <div className="aqi-status-badge" id="aqi-status-badge">
            <span>{currentCategory.emoji} {currentCategory.name}</span>
          </div>
        </div>

        {/* Sliding indicator pin */}
        <div className="gauge-slider-track">
          <div
            className="gauge-slider-pin"
            style={{ left: pinLeft }}
            title={`EPA Category ${aqi}: ${currentCategory.name}`}
            id="aqi-gauge-pin"
          />
        </div>

        {/* Gauge labels */}
        <div className="gauge-labels">
          <span>GOOD</span>
          <span>MODERATE</span>
          <span>SENSITIVE</span>
          <span>POOR</span>
          <span>SEVERE</span>
          <span>HAZARD</span>
        </div>
      </div>

      {/* Detailed pollutants Grid */}
      <div>
        <h4 className="pollutants-title">Chemical Pollutant Breakdown</h4>
        <div className="pollutants-grid">
          {/* PM 2.5 */}
          <div className="pollutant-card">
            <div className="pollutant-header">
              <span className="pollutant-name">PM<sub>2.5</sub></span>
              <span className={`pollutant-status-dot ${getPollutantStatus("pm2_5", pollutants.pm2_5)}`} />
            </div>
            <div>
              <div className="pollutant-value">{pollutants.pm2_5}</div>
              <div className="pollutant-unit">µg/m³</div>
            </div>
          </div>

          {/* PM 10 */}
          <div className="pollutant-card">
            <div className="pollutant-header">
              <span className="pollutant-name">PM<sub>10</sub></span>
              <span className={`pollutant-status-dot ${getPollutantStatus("pm10", pollutants.pm10)}`} />
            </div>
            <div>
              <div className="pollutant-value">{pollutants.pm10}</div>
              <div className="pollutant-unit">µg/m³</div>
            </div>
          </div>

          {/* NO2 */}
          <div className="pollutant-card">
            <div className="pollutant-header">
              <span className="pollutant-name">NO<sub>2</sub></span>
              <span className={`pollutant-status-dot ${getPollutantStatus("no2", pollutants.no2)}`} />
            </div>
            <div>
              <div className="pollutant-value">{pollutants.no2}</div>
              <div className="pollutant-unit">µg/m³</div>
            </div>
          </div>

          {/* O3 */}
          <div className="pollutant-card">
            <div className="pollutant-header">
              <span className="pollutant-name">O<sub>3</sub></span>
              <span className={`pollutant-status-dot ${getPollutantStatus("o3", pollutants.o3)}`} />
            </div>
            <div>
              <div className="pollutant-value">{pollutants.o3}</div>
              <div className="pollutant-unit">µg/m³</div>
            </div>
          </div>

          {/* CO */}
          <div className="pollutant-card">
            <div className="pollutant-header">
              <span className="pollutant-name">CO</span>
              <span className={`pollutant-status-dot ${getPollutantStatus("co", pollutants.co)}`} />
            </div>
            <div>
              <div className="pollutant-value">{pollutants.co}</div>
              <div className="pollutant-unit">µg/m³</div>
            </div>
          </div>

          {/* SO2 */}
          <div className="pollutant-card">
            <div className="pollutant-header">
              <span className="pollutant-name">SO<sub>2</sub></span>
              <span className={`pollutant-status-dot ${getPollutantStatus("so2", pollutants.so2)}`} />
            </div>
            <div>
              <div className="pollutant-value">{pollutants.so2}</div>
              <div className="pollutant-unit">µg/m³</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
