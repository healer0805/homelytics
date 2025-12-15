// Market trend analysis utilities

export interface MarketTrendData {
  priceMovement: {
    direction: "up" | "down" | "stable";
    percentage: number;
    period: string;
  };
  medianChange: {
    value: number;
    percentage: number;
    period: string;
  };
  salesActivity: {
    level: "high" | "medium" | "low";
    count: number;
    period: string;
  };
  trendScore: number; // 0-100
}

/**
 * Generate mock market trend data based on address
 */
export function generateMarketTrends(address: string): MarketTrendData {
  const hash = address.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  // Price movement
  const priceChange = ((hash % 20) - 10) / 10; // -1% to +1%
  const direction: "up" | "down" | "stable" = 
    priceChange > 0.3 ? "up" : priceChange < -0.3 ? "down" : "stable";
  
  // Median change
  const medianChange = ((hash % 15) - 7) / 10; // -0.7% to +0.7%
  
  // Sales activity
  const salesCount = 15 + (hash % 20);
  const activityLevel: "high" | "medium" | "low" = 
    salesCount > 25 ? "high" : salesCount > 18 ? "medium" : "low";
  
  // Calculate trend score
  let trendScore = 50; // Base score
  if (direction === "up") trendScore += 20;
  else if (direction === "down") trendScore -= 20;
  
  if (activityLevel === "high") trendScore += 15;
  else if (activityLevel === "low") trendScore -= 15;
  
  trendScore = Math.max(0, Math.min(100, trendScore));
  
  return {
    priceMovement: {
      direction,
      percentage: Math.abs(priceChange * 10),
      period: "Last 3 months",
    },
    medianChange: {
      value: medianChange * 50000,
      percentage: Math.abs(medianChange * 10),
      period: "Last 6 months",
    },
    salesActivity: {
      level: activityLevel,
      count: salesCount,
      period: "Last 30 days",
    },
    trendScore: Math.round(trendScore),
  };
}

