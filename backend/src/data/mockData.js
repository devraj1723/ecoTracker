/**
 * High-Fidelity Mock Weather and Air Quality Generator for EcoTrack
 * Standardized to match the exact schema returned by the live endpoint.
 */

// Helper to get real WeatherAPI CDN icon urls based on standard code
function getConditionIcon(code, isDay = 1) {
  const prefix = "//cdn.weatherapi.com/weather/64x64";
  const time = isDay ? "day" : "night";
  
  switch (code) {
    case 1000: return `${prefix}/${time}/113.png`; // Sunny/Clear
    case 1003: return `${prefix}/${time}/116.png`; // Partly Cloudy
    case 1006: return `${prefix}/${time}/119.png`; // Cloudy
    case 1009: return `${prefix}/${time}/122.png`; // Overcast
    case 1030: return `${prefix}/${time}/143.png`; // Mist
    case 1063: return `${prefix}/${time}/176.png`; // Patchy rain
    case 1087: return `${prefix}/${time}/200.png`; // Thundery outbreaks
    case 1135: return `${prefix}/${time}/248.png`; // Fog/Smog
    case 1153: return `${prefix}/${time}/266.png`; // Drizzle
    case 1183: return `${prefix}/${time}/296.png`; // Light rain
    case 1195: return `${prefix}/${time}/308.png`; // Heavy rain
    case 1213: return `${prefix}/${time}/326.png`; // Light snow
    default: return `${prefix}/${time}/113.png`;
  }
}

// Curated profiles with standard nested condition structure and temp_f pre-calculated
const cityProfiles = {
  reykjavik: {
    city: "Reykjavik",
    country: "Iceland",
    temp_c: 4.0,
    temp_f: 39.2,
    condition: {
      text: "Clear & Crisp",
      icon: "//cdn.weatherapi.com/weather/64x64/day/113.png",
      code: 1000
    },
    humidity: 55,
    wind_kph: 24.0,
    wind_dir: "NNE",
    pressure_mb: 1012,
    aqi_us_epa: 1, // Good
    pollutants: {
      pm2_5: 3.2,
      pm10: 5.5,
      no2: 2.1,
      co: 150.0,
      o3: 42.0,
      so2: 0.8
    }
  },
  sydney: {
    city: "Sydney",
    country: "Australia",
    temp_c: 22.0,
    temp_f: 71.6,
    condition: {
      text: "Sunny & Pleasant",
      icon: "//cdn.weatherapi.com/weather/64x64/day/113.png",
      code: 1000
    },
    humidity: 60,
    wind_kph: 12.0,
    wind_dir: "SSE",
    pressure_mb: 1018,
    aqi_us_epa: 1, // Good
    pollutants: {
      pm2_5: 8.5,
      pm10: 14.2,
      no2: 5.4,
      co: 220.0,
      o3: 45.0,
      so2: 1.2
    }
  },
  london: {
    city: "London",
    country: "United Kingdom",
    temp_c: 14.0,
    temp_f: 57.2,
    condition: {
      text: "Light Drizzle",
      icon: "//cdn.weatherapi.com/weather/64x64/day/266.png",
      code: 1153
    },
    humidity: 88,
    wind_kph: 18.0,
    wind_dir: "WSW",
    pressure_mb: 1008,
    aqi_us_epa: 2, // Moderate
    pollutants: {
      pm2_5: 14.8,
      pm10: 22.4,
      no2: 26.5,
      co: 380.0,
      o3: 52.0,
      so2: 3.4
    }
  },
  amritsar: {
    city: "Amritsar",
    country: "India",
    temp_c: 36.0,
    temp_f: 96.8,
    condition: {
      text: "Hazy & Hot",
      icon: "//cdn.weatherapi.com/weather/64x64/day/248.png",
      code: 1135
    },
    humidity: 38,
    wind_kph: 9.0,
    wind_dir: "W",
    pressure_mb: 1002,
    aqi_us_epa: 3, // Unhealthy for Sensitive Groups
    pollutants: {
      pm2_5: 42.6,
      pm10: 76.2,
      no2: 34.1,
      co: 680.0,
      o3: 88.5,
      so2: 6.8
    }
  },
  cairo: {
    city: "Cairo",
    country: "Egypt",
    temp_c: 32.0,
    temp_f: 89.6,
    condition: {
      text: "Dusty & Windy",
      icon: "//cdn.weatherapi.com/weather/64x64/day/143.png",
      code: 1030
    },
    humidity: 28,
    wind_kph: 26.0,
    wind_dir: "NE",
    pressure_mb: 1006,
    aqi_us_epa: 4, // Unhealthy
    pollutants: {
      pm2_5: 72.4,
      pm10: 124.8,
      no2: 48.2,
      co: 920.0,
      o3: 110.1,
      so2: 14.2
    }
  },
  beijing: {
    city: "Beijing",
    country: "China",
    temp_c: 20.0,
    temp_f: 68.0,
    condition: {
      text: "Heavy Smog",
      icon: "//cdn.weatherapi.com/weather/64x64/day/248.png",
      code: 1135
    },
    humidity: 74,
    wind_kph: 5.0,
    wind_dir: "CALM",
    pressure_mb: 1010,
    aqi_us_epa: 5, // Very Unhealthy
    pollutants: {
      pm2_5: 165.2,
      pm10: 245.5,
      no2: 78.4,
      co: 1850.0,
      o3: 140.2,
      so2: 24.5
    }
  },
  newdelhi: {
    city: "New Delhi",
    country: "India",
    temp_c: 34.0,
    temp_f: 93.2,
    condition: {
      text: "Hazardous Smog",
      icon: "//cdn.weatherapi.com/weather/64x64/day/248.png",
      code: 1135
    },
    humidity: 80,
    wind_kph: 4.0,
    wind_dir: "ESE",
    pressure_mb: 1001,
    aqi_us_epa: 6, // Hazardous
    pollutants: {
      pm2_5: 312.4,
      pm10: 485.0,
      no2: 124.5,
      co: 3200.0,
      o3: 195.4,
      so2: 38.6
    }
  }
};

/**
 * Deterministically generates mock data for ANY city name
 * to ensure robust queries never crash and feel organic.
 */
function generateDeterministicProfile(cityName) {
  const normCity = cityName.trim().toLowerCase();
  
  // Calculate a basic hash from string
  let hash = 0;
  for (let i = 0; i < normCity.length; i++) {
    hash = normCity.charCodeAt(i) + ((hash << 5) - hash);
  }
  hash = Math.abs(hash);

  // Deterministic metrics based on hash
  const isNorthern = (hash % 2) === 0;
  const temp_c = parseFloat(((hash % 38) - 5).toFixed(1)); // -5C to 32C
  const temp_f = parseFloat((temp_c * 1.8 + 32).toFixed(1)); // convert to Fahrenheit
  const humidity = 30 + (hash % 61); // 30% to 90%
  const windSpeed = parseFloat((3 + (hash % 35)).toFixed(1)); // 3 to 37 kph
  const directions = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  const windDir = directions[hash % directions.length];
  const pressure = 990 + (hash % 36); // 990 to 1025 mb

  // Map hash to weather condition
  const conditions = [
    { text: "Sunny", code: 1000 },
    { text: "Partly cloudy", code: 1003 },
    { text: "Cloudy", code: 1006 },
    { text: "Overcast", code: 1009 },
    { text: "Mist", code: 1030 },
    { text: "Patchy rain nearby", code: 1063 },
    { text: "Thundery outbreaks in nearby", code: 1087 },
    { text: "Light rain", code: 1183 },
    { text: "Heavy rain", code: 1195 },
    { text: "Light snow", code: 1213 }
  ];
  const selectedCond = conditions[hash % conditions.length];

  // Map hash to AQI brackets (1 to 6)
  const aqiVal = (hash % 6) + 1;

  // Pollutants mapped logically according to AQI bracket
  let pm2_5, pm10, no2, co, o3, so2;
  switch (aqiVal) {
    case 1: // Good
      pm2_5 = 2.0 + (hash % 100) / 10; // 2.0 - 12.0
      pm10 = 5.0 + (hash % 150) / 10;  // 5.0 - 20.0
      no2 = 1.0 + (hash % 80) / 10;    // 1.0 - 9.0
      co = 100 + (hash % 150);         // 100 - 250
      o3 = 20.0 + (hash % 300) / 10;   // 20 - 50
      so2 = 0.5 + (hash % 15) / 10;    // 0.5 - 2.0
      break;
    case 2: // Moderate
      pm2_5 = 12.1 + (hash % 233) / 10; // 12.1 - 35.4
      pm10 = 20.1 + (hash % 350) / 10;  // 20.1 - 55.0
      no2 = 10.0 + (hash % 200) / 10;   // 10.0 - 30.0
      co = 250 + (hash % 300);          // 250 - 550
      o3 = 50.1 + (hash % 200) / 10;    // 50.1 - 70.0
      so2 = 2.1 + (hash % 30) / 10;     // 2.1 - 5.0
      break;
    case 3: // Unhealthy for Sensitive
      pm2_5 = 35.5 + (hash % 200) / 10; // 35.5 - 55.4
      pm10 = 55.1 + (hash % 400) / 10;  // 55.1 - 95.0
      no2 = 30.1 + (hash % 300) / 10;   // 30.1 - 60.0
      co = 550 + (hash % 400);          // 550 - 950
      o3 = 70.1 + (hash % 350) / 10;    // 70.1 - 105.0
      so2 = 5.1 + (hash % 80) / 10;     // 5.1 - 13.0
      break;
    case 4: // Unhealthy
      pm2_5 = 55.5 + (hash % 950) / 10;  // 55.5 - 150.4
      pm10 = 95.1 + (hash % 1550) / 10; // 95.1 - 250.0
      no2 = 60.1 + (hash % 400) / 10;    // 60.1 - 100.0
      co = 950 + (hash % 1000);          // 950 - 1950
      o3 = 105.1 + (hash % 600) / 10;    // 105.1 - 165.0
      so2 = 13.1 + (hash % 120) / 10;    // 13.1 - 25.0
      break;
    case 5: // Very Unhealthy
      pm2_5 = 150.5 + (hash % 1000) / 10; // 150.5 - 250.4
      pm10 = 250.1 + (hash % 1700) / 10; // 250.1 - 420.0
      no2 = 100.1 + (hash % 800) / 10;   // 100.1 - 180.0
      co = 1950 + (hash % 1500);          // 1950 - 3450
      o3 = 165.1 + (hash % 400) / 10;    // 165.1 - 205.0
      so2 = 25.1 + (hash % 200) / 10;    // 25.1 - 45.0
      break;
    default: // Hazardous
      pm2_5 = 250.5 + (hash % 2500) / 10; // 250.5 - 500.5
      pm10 = 420.1 + (hash % 2800) / 10; // 420.1 - 700.0
      no2 = 180.1 + (hash % 1200) / 10;  // 180.1 - 300.0
      co = 3450 + (hash % 3000);          // 3450 - 6450
      o3 = 205.1 + (hash % 1000) / 10;    // 205.1 - 305.0
      so2 = 45.1 + (hash % 400) / 10;    // 45.1 - 85.0
      break;
  }

  // Capitalize first letter of city name
  const formattedCity = cityName.charAt(0).toUpperCase() + cityName.slice(1).toLowerCase();

  return {
    city: formattedCity,
    country: "India",
    temp_c,
    temp_f,
    condition: {
      text: selectedCond.text,
      icon: getConditionIcon(selectedCond.code, 1),
      code: selectedCond.code
    },
    humidity,
    wind_kph: windSpeed,
    wind_dir: windDir,
    pressure_mb: pressure,
    aqi_us_epa: aqiVal,
    pollutants: {
      pm2_5: parseFloat(pm2_5.toFixed(1)),
      pm10: parseFloat(pm10.toFixed(1)),
      no2: parseFloat(no2.toFixed(1)),
      co: parseFloat(co.toFixed(1)),
      o3: parseFloat(o3.toFixed(1)),
      so2: parseFloat(so2.toFixed(1))
    }
  };
}

/**
 * Master mock selector
 */
export function getMockData(cityName) {
  if (!cityName) return null;
  const key = cityName.trim().toLowerCase().replace(/\s+/g, "");

  if (cityProfiles[key]) {
    return {
      ...cityProfiles[key],
      success: true,
      mode: "mock"
    };
  }

  return {
    ...generateDeterministicProfile(cityName),
    success: true,
    mode: "mock"
  };
}
