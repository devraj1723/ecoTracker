import React from "react";
import { ShieldCheck, Heart, AlertTriangle, Skull, ShieldAlert } from "lucide-react";

export default function InfoBanner({ aqi }) {
  // Map index category recommendations
  const advisories = {
    1: {
      title: "Excellent Air Conditions",
      description: "Air quality is satisfying and poses little or no risk. It is a fantastic day to open windows for natural ventilation, enjoy outdoor exercises, and plan outdoor recreation!",
      icon: ShieldCheck
    },
    2: {
      title: "Moderate Air Conditions",
      description: "Air quality is acceptable. However, unusually sensitive individuals should consider reducing intense outdoor training. Normal indoor ventilation is generally fine.",
      icon: Heart
    },
    3: {
      title: "Elevated Exposure Caution",
      description: "Members of sensitive groups (seniors, young children, individuals with asthma or COPD) may experience minor irritation. Active individuals should limit prolonged outdoor workouts.",
      icon: ShieldAlert
    },
    4: {
      title: "Unhealthy Air Conditions",
      description: "Air quality is poor. Everyone may begin to experience minor respiratory discomfort. Active individuals should move training sessions indoors, run air purifiers, and keep windows closed.",
      icon: AlertTriangle
    },
    5: {
      title: "Severe Pollution Warning",
      description: "Serious health alert! The general public is likely to be affected. Avoid strenuous outdoor activities. If you must go outside, wearing a high-efficiency N95 particulate mask is highly advised.",
      icon: AlertTriangle
    },
    6: {
      title: "Extreme Hazardous Emergency",
      description: "Emergency conditions! Stay completely indoors, keep windows and doors securely sealed, and run indoor air cleaners (HEPA) on high. Avoid all physical outdoor exertion.",
      icon: Skull
    }
  };

  const currentAdvisory = advisories[aqi] || advisories[1];
  const IconComponent = currentAdvisory.icon;

  return (
    <div className="glass-card advice-banner" id="aqi-advice-banner">
      <div className="advice-icon-box">
        <IconComponent size={24} />
      </div>
      <div className="advice-info">
        <h4 className="advice-title">{currentAdvisory.title}</h4>
        <p className="advice-desc">{currentAdvisory.description}</p>
      </div>
    </div>
  );
}
