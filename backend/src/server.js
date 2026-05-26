import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { getMockData } from "./data/mockData.js";

// Load configuration
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend integration
app.use(cors({
  origin: "*", // Allows access from any port (e.g. Vite default 5173, production Nginx etc.)
}));

app.use(express.json());

// API Status health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    apiMode: isLiveKeyAvailable() ? "live" : "mock"
  });
});

/**
 * Helper to check if a valid WeatherAPI.com key is configured
 */
function isLiveKeyAvailable() {
  const key = process.env.WEATHER_API_KEY;
  if (!key) return false;
  
  const placeholders = [
    "YOUR_API_KEY_HERE",
    "PLACEHOLDER",
    "YOUR_KEY",
    "YOUR_WEATHERAPI_KEY"
  ];
  
  return !placeholders.includes(key.trim().toUpperCase());
}

/**
 * Main Weather & Air Quality API Endpoint
 * GET /api/weather?city=Amritsar
 */
app.get("/api/weather", async (req, res) => {
  const cityName = req.query.city;
  
  if (!cityName) {
    return res.status(400).json({
      success: false,
      error: "City query parameter is required. Usage: /api/weather?city=London"
    });
  }

  // Determine if we use live API key or fallback Mock mode
  if (isLiveKeyAvailable()) {
    try {
      const apiKey = process.env.WEATHER_API_KEY.trim();
      const apiUrl = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(cityName)}&aqi=yes`;
      
      console.log(`[EcoTrack-Live] Querying WeatherAPI for city: "${cityName}"`);
      
      const response = await fetch(apiUrl);
      const data = await response.json();
      
      if (!response.ok) {
        // If external API returns an error (e.g., city not found or key revoked)
        console.warn(`[EcoTrack-Live] WeatherAPI returned error code ${response.status}:`, data.error?.message);
        
        // Failover to mock rather than crashing, but flag it
        console.warn(`[EcoTrack-Live] Failing over to Mock Data Engine for city: "${cityName}"`);
        const mockResult = getMockData(cityName);
        return res.json({
          ...mockResult,
          warning: data.error?.message || "Live API failed; loaded fallback mock data."
        });
      }
      
      // Clean, shape and serialize the returned data
      const shapedData = {
        success: true,
        mode: "live",
        city: data.location.name,
        country: data.location.country,
        temp_c: Math.round(data.current.temp_c * 10) / 10,
        temp_f: Math.round(data.current.temp_f * 10) / 10,
        condition: {
          text: data.current.condition.text,
          icon: data.current.condition.icon, // standard url, e.g. //cdn.weatherapi.com/weather/64x64/day/116.png
          code: data.current.condition.code
        },
        humidity: data.current.humidity,
        wind_kph: data.current.wind_kph,
        wind_dir: data.current.wind_dir,
        pressure_mb: data.current.pressure_mb,
        aqi_us_epa: data.current.air_quality["us-epa-index"] || 1, // fallback to good
        pollutants: {
          pm2_5: Math.round((data.current.air_quality.pm2_5 || 0) * 10) / 10,
          pm10: Math.round((data.current.air_quality.pm10 || 0) * 10) / 10,
          no2: Math.round((data.current.air_quality.no2 || 0) * 10) / 10,
          co: Math.round((data.current.air_quality.co || 0) * 10) / 10,
          o3: Math.round((data.current.air_quality.o3 || 0) * 10) / 10,
          so2: Math.round((data.current.air_quality.so2 || 0) * 10) / 10
        }
      };
      
      return res.json(shapedData);
      
    } catch (error) {
      console.error("[EcoTrack-Backend] Severe connection error on live call:", error.message);
      console.warn(`[EcoTrack-Backend] Falling back to Mock Data Engine for: "${cityName}"`);
      const mockResult = getMockData(cityName);
      return res.json({
        ...mockResult,
        warning: "Network connection to Live API failed. Displaying fallback mock data."
      });
    }
  } else {
    // Return mock data directly
    console.log(`[EcoTrack-Mock] Serving high-fidelity mock data for city: "${cityName}"`);
    const mockResult = getMockData(cityName);
    return res.json(mockResult);
  }
});

// Start Express Server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`===================================================`);
  console.log(`🍀 EcoTrack API running on: http://localhost:${PORT}`);
  console.log(`🔋 Current Mode: ${isLiveKeyAvailable() ? "📡 LIVE API MODE" : "📦 MOCK DATA FALLBACK MODE"}`);
  console.log(`===================================================`);
});
