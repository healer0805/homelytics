"use client";

import { useState, useEffect } from "react";
import { formatCurrency } from "../utils/currency";

type RecentPropertiesProps = {
  lastAddress: string | null;
};

const MOCK_RECENT = [
  {
    address: "214 Oakridge Ave",
    estimate: 485_000,
    confidence: "high",
  },
  {
    address: "87 Brookside Lane",
    estimate: 532_000,
    confidence: "medium",
  },
  {
    address: "19 Harborview Rd",
    estimate: 761_000,
    confidence: "high",
  },
];

export default function RecentProperties({ lastAddress }: RecentPropertiesProps) {
  const [savedValuations, setSavedValuations] = useState<any[]>([]);

  useEffect(() => {
    // Load saved valuations from localStorage
    const saved = JSON.parse(localStorage.getItem("savedValuations") || "[]");
    setSavedValuations(saved.slice(-3).reverse()); // Get last 3, most recent first

    // Listen for new saves
    const handleSave = () => {
      const updated = JSON.parse(localStorage.getItem("savedValuations") || "[]");
      setSavedValuations(updated.slice(-3).reverse());
    };
    window.addEventListener("valuationSaved", handleSave);
    return () => window.removeEventListener("valuationSaved", handleSave);
  }, []);

  // Combine saved valuations with mock data
  const savedItems = savedValuations.map((v) => ({
    address: v.propertyFeatures?.address || v.address || "Unknown",
    estimate: v.estimatedValue || v.estimate || 0,
    confidence: v.confidence?.level || v.confidence || "medium",
  }));

  const items = lastAddress
    ? [
        { address: lastAddress, estimate: 600_000, confidence: "high" },
        ...savedItems,
        ...MOCK_RECENT,
      ].slice(0, 6)
    : [...savedItems, ...MOCK_RECENT].slice(0, 6);

  return (
    <div className="recent-properties">
      <p className="recent-description">Recently valued properties</p>
      <p className="recent-note">Showing your saved valuations and sample data</p>
      <div className="cards-grid">
        {items.map((item, index) => (
          <article key={`${item.address}-${index}`} className="property-card">
            <h3 className="property-address">{item.address}</h3>
            <p className="property-estimate">
              Estimated value
              <span>{formatCurrency(item.estimate)}</span>
            </p>
            <p className="property-meta">
              Confidence: <strong>{item.confidence}</strong>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}


