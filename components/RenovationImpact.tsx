"use client";

import { useState } from "react";
import {
  Renovation,
  RenovationType,
  calculateRenovationImpact,
  RENOVATION_IMPACT_MULTIPLIERS,
} from "../utils/renovationImpact";
import { formatCurrency } from "../utils/currency";

type RenovationImpactProps = {
  baseValue: number;
  onValueChange?: (newValue: number) => void;
};

const RENOVATION_OPTIONS: Array<{
  type: RenovationType;
  label: string;
  defaultCosts: { basic: number; standard: number; premium: number };
}> = [
  {
    type: "kitchen",
    label: "Kitchen",
    defaultCosts: { basic: 15000, standard: 30000, premium: 60000 },
  },
  {
    type: "bathroom",
    label: "Bathroom",
    defaultCosts: { basic: 10000, standard: 20000, premium: 40000 },
  },
  {
    type: "flooring",
    label: "Flooring",
    defaultCosts: { basic: 8000, standard: 15000, premium: 30000 },
  },
  {
    type: "painting",
    label: "Painting",
    defaultCosts: { basic: 3000, standard: 6000, premium: 12000 },
  },
  {
    type: "landscaping",
    label: "Landscaping",
    defaultCosts: { basic: 5000, standard: 12000, premium: 25000 },
  },
  {
    type: "roofing",
    label: "Roofing",
    defaultCosts: { basic: 10000, standard: 20000, premium: 40000 },
  },
  {
    type: "windows",
    label: "Windows",
    defaultCosts: { basic: 8000, standard: 15000, premium: 30000 },
  },
  {
    type: "heating",
    label: "Heating System",
    defaultCosts: { basic: 5000, standard: 10000, premium: 20000 },
  },
  {
    type: "electrical",
    label: "Electrical",
    defaultCosts: { basic: 5000, standard: 10000, premium: 20000 },
  },
  {
    type: "plumbing",
    label: "Plumbing",
    defaultCosts: { basic: 5000, standard: 10000, premium: 20000 },
  },
];

export default function RenovationImpact({
  baseValue,
  onValueChange,
}: RenovationImpactProps) {
  const [renovations, setRenovations] = useState<Renovation[]>([]);

  const toggleRenovation = (type: RenovationType, quality: "basic" | "standard" | "premium") => {
    const existingIndex = renovations.findIndex((r) => r.type === type);
    const option = RENOVATION_OPTIONS.find((o) => o.type === type);
    
    if (!option) return;

    if (existingIndex >= 0) {
      const existing = renovations[existingIndex];
      if (existing.quality === quality) {
        // Remove if same quality
        const updated = renovations.filter((_, i) => i !== existingIndex);
        setRenovations(updated);
        updateImpact(updated);
      } else {
        // Update quality
        const updated = [...renovations];
        updated[existingIndex] = {
          type,
          quality,
          cost: option.defaultCosts[quality],
        };
        setRenovations(updated);
        updateImpact(updated);
      }
    } else {
      // Add new
      const updated = [
        ...renovations,
        {
          type,
          quality,
          cost: option.defaultCosts[quality],
        },
      ];
      setRenovations(updated);
      updateImpact(updated);
    }
  };

  const updateCost = (type: RenovationType, cost: number) => {
    const updated = renovations.map((r) =>
      r.type === type ? { ...r, cost: Math.max(0, cost) } : r
    );
    setRenovations(updated);
    updateImpact(updated);
  };

  const updateImpact = (renovationsList: Renovation[]) => {
    const impact = calculateRenovationImpact(baseValue, renovationsList);
    if (onValueChange) {
      onValueChange(impact.adjustedValue);
    }
  };

  const impact = calculateRenovationImpact(baseValue, renovations);

  return (
    <div className="renovation-impact">
      <h3 className="section-subtitle">Renovation Impact Estimator</h3>
      <p className="section-description">
        Select renovations to see how they impact your property value
      </p>

      <div className="renovation-options">
        {RENOVATION_OPTIONS.map((option) => {
          const existing = renovations.find((r) => r.type === option.type);
          return (
            <div key={option.type} className="renovation-option">
              <div className="renovation-header">
                <span className="renovation-label">{option.label}</span>
                {existing && (
                  <input
                    type="number"
                    min="0"
                    className="renovation-cost-input"
                    value={existing.cost}
                    onChange={(e) => updateCost(option.type, parseFloat(e.target.value) || 0)}
                    onClick={(e) => e.stopPropagation()}
                  />
                )}
              </div>
              <div className="renovation-quality-buttons">
                {(["basic", "standard", "premium"] as const).map((quality) => (
                  <button
                    key={quality}
                    type="button"
                    className={`quality-button ${
                      existing?.quality === quality ? "active" : ""
                    }`}
                    onClick={() => toggleRenovation(option.type, quality)}
                  >
                    {quality.charAt(0).toUpperCase() + quality.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {renovations.length > 0 && (
        <div className="renovation-summary">
          <div className="summary-row">
            <span>Base Value:</span>
            <strong>{formatCurrency(baseValue)}</strong>
          </div>
          <div className="summary-row">
            <span>Total Renovation Cost:</span>
            <strong>{formatCurrency(impact.totalCost)}</strong>
          </div>
          <div className="summary-row">
            <span>Value Increase:</span>
            <strong className="positive">{formatCurrency(impact.valueIncrease)}</strong>
          </div>
          <div className="summary-row highlight">
            <span>Adjusted Value:</span>
            <strong>{formatCurrency(impact.adjustedValue)}</strong>
          </div>
          <div className="summary-row">
            <span>ROI:</span>
            <strong className={impact.roi >= 0 ? "positive" : "negative"}>
              {impact.roi >= 0 ? "+" : ""}{impact.roi.toFixed(1)}%
            </strong>
          </div>
        </div>
      )}
    </div>
  );
}

