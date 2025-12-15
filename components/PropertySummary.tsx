"use client";

import { generatePropertySummary, ValuationSummary } from "../utils/propertySummary";
import { formatCurrency } from "../utils/currency";

type PropertySummaryProps = {
  summary: ValuationSummary;
};

export default function PropertySummary({ summary }: PropertySummaryProps) {
  const explanation = generatePropertySummary(summary);

  return (
    <div className="property-summary">
      <h3 className="section-subtitle">Valuation Summary</h3>
      <div className="summary-content">
        <div className="summary-highlight">
          <div className="summary-estimate">
            <span className="summary-label">Estimated Value</span>
            <span className="summary-value">
              {formatCurrency(summary.estimatedValue)}
            </span>
          </div>
          <div className="summary-metrics">
            <div className="summary-metric">
              <span className="metric-label">Confidence</span>
              <span className={`metric-value confidence-${summary.confidence.level}`}>
                {summary.confidence.level.toUpperCase()}
              </span>
            </div>
            <div className="summary-metric">
              <span className="metric-label">Location Rating</span>
              <span className="metric-value">{summary.locationRating.toFixed(1)}/10</span>
            </div>
            <div className="summary-metric">
              <span className="metric-label">Comparables</span>
              <span className="metric-value">{summary.comparablesCount}</span>
            </div>
          </div>
        </div>
        <div className="summary-explanation">
          {explanation.split("\n\n").map((paragraph, index) => (
            <p key={index} className="explanation-paragraph">
              {paragraph.split("**").map((part, i) =>
                i % 2 === 1 ? <strong key={i}>{part}</strong> : part
              )}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

