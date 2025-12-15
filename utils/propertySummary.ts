// Automated property summary generator

import { Comparable, PropertyFeatures } from "./calculations";
import { MarketTrendData } from "./marketTrends";

export interface ValuationSummary {
  estimatedValue: number;
  confidence: { level: "high" | "medium" | "low"; score: number };
  locationRating: number;
  marketTrends: MarketTrendData;
  comparablesCount: number;
  propertyFeatures: PropertyFeatures;
}

/**
 * Generate an automated explanation of how the valuation was calculated
 */
export function generatePropertySummary(summary: ValuationSummary): string {
  const { estimatedValue, confidence, locationRating, marketTrends, comparablesCount, propertyFeatures } = summary;
  
  let explanation = `This property valuation of ${estimatedValue.toLocaleString()} was calculated using a comprehensive multi-model approach.\n\n`;
  
  // Comparables section
  explanation += `**Comparable Analysis:** `;
  explanation += `The estimate is based on ${comparablesCount} comparable property sale${comparablesCount !== 1 ? "s" : ""} in the area. `;
  explanation += `The confidence level is ${confidence.level} (score: ${confidence.score}/100), `;
  if (confidence.level === "high") {
    explanation += `indicating strong data quality with consistent pricing and nearby sales. `;
  } else if (confidence.level === "medium") {
    explanation += `indicating reasonable data quality with some variation in comparable properties. `;
  } else {
    explanation += `indicating limited data quality with significant variation in comparable properties. `;
  }
  explanation += `\n\n`;
  
  // Property features
  explanation += `**Property Characteristics:** `;
  explanation += `This ${propertyFeatures.bedrooms}-bedroom, ${propertyFeatures.bathrooms}-bathroom property `;
  if (propertyFeatures.houseSizeSqm > 0) {
    explanation += `features ${propertyFeatures.houseSizeSqm.toLocaleString()} m² of living space `;
  }
  if (propertyFeatures.landSizeSqm > 0) {
    explanation += `on a ${propertyFeatures.landSizeSqm.toLocaleString()} m² lot. `;
  }
  if (propertyFeatures.yearBuilt > 0) {
    const age = new Date().getFullYear() - propertyFeatures.yearBuilt;
    explanation += `Built in ${propertyFeatures.yearBuilt} (${age} years old). `;
  }
  explanation += `\n\n`;
  
  // Location
  explanation += `**Location Quality:** `;
  explanation += `The property has a location rating of ${locationRating.toFixed(1)}/10, `;
  if (locationRating >= 8) {
    explanation += `indicating excellent proximity to schools, transport, and amenities. `;
  } else if (locationRating >= 6) {
    explanation += `indicating good access to essential services and facilities. `;
  } else {
    explanation += `indicating moderate access to local amenities. `;
  }
  explanation += `\n\n`;
  
  // Market trends
  explanation += `**Market Trends:** `;
  explanation += `The local market shows ${marketTrends.priceMovement.direction === "up" ? "an upward" : marketTrends.priceMovement.direction === "down" ? "a downward" : "stable"} trend `;
  explanation += `with ${marketTrends.priceMovement.percentage.toFixed(1)}% price movement ${marketTrends.priceMovement.period.toLowerCase()}. `;
  explanation += `Sales activity is ${marketTrends.salesActivity.level} with ${marketTrends.salesActivity.count} sales ${marketTrends.salesActivity.period.toLowerCase()}. `;
  explanation += `Overall market trend score: ${marketTrends.trendScore}/100. `;
  explanation += `\n\n`;
  
  // Methodology
  explanation += `**Valuation Methodology:** `;
  explanation += `The final estimate combines three models: distance-weighted comparable analysis (40%), `;
  explanation += `price-per-square-meter adjustment (35%), and feature-based comparison (25%). `;
  explanation += `This multi-model approach provides a balanced estimate that accounts for location, `;
  explanation += `property size, and key features.`;
  
  return explanation;
}

