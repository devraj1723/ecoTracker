import React, { useState, useEffect } from "react";
import { Search, History, Sparkles } from "lucide-react";

export default function CitySearch({ onSearch, activeCity }) {
  const [query, setQuery] = useState("");
  const [history, setHistory] = useState([]);

  // Suggested starter cities showcasing different AQI categories
  const suggestedCities = [
    { name: "Reykjavik", label: "Good 🟢" },
    { name: "London", label: "Moderate 🟡" },
    { name: "Amritsar", label: "Sensitive 🟠" },
    { name: "Cairo", label: "Unhealthy 🔴" },
    { name: "Beijing", label: "Hazardous 🟣" }
  ];

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem("ecotrack_history");
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        setHistory([]);
      }
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    onSearch(trimmed);
    updateHistory(trimmed);
  };

  const updateHistory = (city) => {
    // Format city name nicely
    const formatted = city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();
    
    // Push to history, removing duplicates, limit to 4 entries
    const newHistory = [formatted, ...history.filter(item => item !== formatted)].slice(0, 4);
    setHistory(newHistory);
    localStorage.setItem("ecotrack_history", JSON.stringify(newHistory));
  };

  const handleClearHistory = (e) => {
    e.stopPropagation();
    setHistory([]);
    localStorage.removeItem("ecotrack_history");
  };

  return (
    <div className="glass-card search-container">
      <form onSubmit={handleSubmit} className="search-box-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="Search city (e.g., Amritsar, London, Reykjavik...)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="City Search Input"
          id="city-search-input"
        />
        <Search className="search-icon-inside" />
        <button type="submit" className="search-btn" id="city-search-submit">
          <Sparkles size={16} />
          <span>Scan</span>
        </button>
      </form>

      {/* Suggested Cities */}
      <div className="suggestion-tags">
        <span className="suggestion-label">Suggestions:</span>
        {suggestedCities.map((item) => (
          <button
            key={item.name}
            type="button"
            className="tag-btn"
            onClick={() => {
              setQuery(item.name);
              onSearch(item.name);
              updateHistory(item.name);
            }}
            style={{
              borderColor: activeCity?.toLowerCase() === item.name.toLowerCase() ? "var(--aqi-color)" : "",
              color: activeCity?.toLowerCase() === item.name.toLowerCase() ? "var(--aqi-text-color)" : "",
              background: activeCity?.toLowerCase() === item.name.toLowerCase() ? "var(--aqi-badge-bg)" : ""
            }}
          >
            {item.name}
          </button>
        ))}
      </div>

      {/* Search History */}
      {history.length > 0 && (
        <div className="suggestion-tags" style={{ marginTop: "0.25rem", borderTop: "1px dashed rgba(255,255,255,0.05)", paddingTop: "0.5rem" }}>
          <span className="suggestion-label" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <History size={12} />
            <span>Recent:</span>
          </span>
          {history.map((city) => (
            <button
              key={city}
              type="button"
              className="tag-btn"
              style={{ fontSize: "0.8rem", padding: "0.25rem 0.6rem" }}
              onClick={() => {
                setQuery(city);
                onSearch(city);
              }}
            >
              {city}
            </button>
          ))}
          <button
            type="button"
            onClick={handleClearHistory}
            style={{
              background: "none",
              border: "none",
              color: "#475569",
              fontSize: "0.75rem",
              cursor: "pointer",
              marginLeft: "auto",
              textDecoration: "underline"
            }}
          >
            Clear Recents
          </button>
        </div>
      )}
    </div>
  );
}
