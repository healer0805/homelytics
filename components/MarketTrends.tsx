"use client";

import { MarketTrendData } from "../utils/marketTrends";
import { formatCurrency } from "../utils/currency";

type MarketTrendsProps = {
  trends: MarketTrendData;
};

export default function MarketTrends({ trends }: MarketTrendsProps) {
  const { priceMovement, medianChange, salesActivity, trendScore } = trends;

  const getTrendColor = (score: number) => {
    if (score >= 70) return "positive";
    if (score >= 40) return "neutral";
    return "negative";
  };

  const getActivityColor = (level: string) => {
    if (level === "high") return "positive";
    if (level === "medium") return "neutral";
    return "negative";
  };

  return (
    <div className="market-trends">
      <h3 className="section-subtitle">Market Trends</h3>
      
      <div className="trends-grid">
        <div className="trend-card">
          <div className="trend-header">
            <span className="trend-label">Price Movement</span>
            <span className={`trend-badge ${priceMovement.direction}`}>
              {priceMovement.direction === "up" ? "↑" : priceMovement.direction === "down" ? "↓" : "→"}
            </span>
          </div>
          <div className="trend-value">
            {priceMovement.direction === "up" ? "+" : priceMovement.direction === "down" ? "-" : ""}
            {priceMovement.percentage.toFixed(1)}%
          </div>
          <div className="trend-period">{priceMovement.period}</div>
        </div>

        <div className="trend-card">
          <div className="trend-header">
            <span className="trend-label">Median Change</span>
            <span className={`trend-badge ${medianChange.value >= 0 ? "up" : "down"}`}>
              {medianChange.value >= 0 ? "↑" : "↓"}
            </span>
          </div>
          <div className="trend-value">
            {medianChange.value >= 0 ? "+" : ""}
            {formatCurrency(Math.abs(medianChange.value))}
          </div>
          <div className="trend-period">
            {medianChange.percentage.toFixed(1)}% {medianChange.period}
          </div>
        </div>

        <div className="trend-card">
          <div className="trend-header">
            <span className="trend-label">Sales Activity</span>
            <span className={`trend-badge ${getActivityColor(salesActivity.level)}`}>
              {salesActivity.level === "high" ? "↑" : salesActivity.level === "medium" ? "→" : "↓"}
            </span>
          </div>
          <div className="trend-value">{salesActivity.count} sales</div>
          <div className="trend-period">{salesActivity.period}</div>
        </div>

        <div className="trend-card trend-score">
          <div className="trend-header">
            <span className="trend-label">Overall Trend Score</span>
          </div>
          <div className="trend-score-value">
            <span className={`score-number ${getTrendColor(trendScore)}`}>{trendScore}</span>
            <span className="score-max">/100</span>
          </div>
          <div className="trend-score-bar">
            <div
              className={`trend-score-fill ${getTrendColor(trendScore)}`}
              style={{ width: `${trendScore}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

