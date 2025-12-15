// Calculation utilities for property valuation

export interface PropertyFeatures {
  bedrooms: number;
  bathrooms: number;
  landSizeSqm: number;
  houseSizeSqm: number;
  yearBuilt: number;
  address?: string;
}

export interface Comparable extends PropertyFeatures {
  address: string;
  sold_price: number;
  distance_km: number;
  sold_date?: string;
}

/**
 * Calculate price per square meter
 */
export function calculatePricePerSqm(price: number, sizeSqm: number): number {
  if (sizeSqm <= 0) return 0;
  return price / sizeSqm;
}

/**
 * Calculate distance between two coordinates (Haversine formula)
 * Mock implementation - in production, use actual coordinates
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Calculate valuation confidence score based on comparables
 */
export function calculateConfidenceScore(comparables: Comparable[]): {
  level: "high" | "medium" | "low";
  score: number;
  factors: string[];
} {
  if (comparables.length === 0) {
    return { level: "low", score: 0, factors: ["No comparable properties found"] };
  }

  let score = 0;
  const factors: string[] = [];

  // Factor 1: Number of comparables (max 30 points)
  if (comparables.length >= 5) {
    score += 30;
    factors.push(`${comparables.length} comparable properties (excellent)`);
  } else if (comparables.length >= 3) {
    score += 20;
    factors.push(`${comparables.length} comparable properties (good)`);
  } else {
    score += 10;
    factors.push(`${comparables.length} comparable properties (limited)`);
  }

  // Factor 2: Price consistency (max 30 points)
  const prices = comparables.map((c) => c.sold_price);
  const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;
  const priceSpread = Math.max(...prices) - Math.min(...prices);
  const priceVariation = (priceSpread / avgPrice) * 100;

  if (priceVariation < 15) {
    score += 30;
    factors.push("Very consistent sale prices");
  } else if (priceVariation < 30) {
    score += 20;
    factors.push("Moderate price variation");
  } else {
    score += 10;
    factors.push("Significant price variation");
  }

  // Factor 3: Distance (max 20 points)
  const avgDistance = comparables.reduce((sum, c) => sum + c.distance_km, 0) / comparables.length;
  if (avgDistance < 0.5) {
    score += 20;
    factors.push("Very close comparables");
  } else if (avgDistance < 1.0) {
    score += 15;
    factors.push("Nearby comparables");
  } else {
    score += 10;
    factors.push("Comparables at moderate distance");
  }

  // Factor 4: Recency (max 20 points)
  const recentCount = comparables.filter((c) => {
    if (!c.sold_date) return true; // Assume recent if no date
    const soldDate = new Date(c.sold_date);
    const monthsAgo = (Date.now() - soldDate.getTime()) / (1000 * 60 * 60 * 24 * 30);
    return monthsAgo < 6;
  }).length;

  if (recentCount === comparables.length) {
    score += 20;
    factors.push("All recent sales");
  } else if (recentCount >= comparables.length * 0.6) {
    score += 15;
    factors.push("Mostly recent sales");
  } else {
    score += 10;
    factors.push("Some older sales included");
  }

  let level: "high" | "medium" | "low";
  if (score >= 70) level = "high";
  else if (score >= 50) level = "medium";
  else level = "low";

  return { level, score, factors };
}

/**
 * Calculate location quality rating (1-10)
 */
export function calculateLocationRating(address: string): {
  rating: number;
  factors: Array<{ name: string; distance: string; score: number }>;
} {
  // Mock implementation - in production, use actual geocoding and proximity data
  const hash = address.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  // Mock proximity data
  const factors = [
    { name: "Schools", distance: `${0.3 + (hash % 5) * 0.2} km`, score: 8 + (hash % 3) },
    { name: "Public Transport", distance: `${0.2 + (hash % 4) * 0.3} km`, score: 7 + (hash % 3) },
    { name: "Shopping Centers", distance: `${0.5 + (hash % 6) * 0.2} km`, score: 7 + (hash % 3) },
    { name: "Parks & Recreation", distance: `${0.4 + (hash % 5) * 0.3} km`, score: 8 + (hash % 2) },
    { name: "Healthcare Facilities", distance: `${1.0 + (hash % 4) * 0.5} km`, score: 6 + (hash % 3) },
  ];

  const avgScore = factors.reduce((sum, f) => sum + f.score, 0) / factors.length;
  const rating = Math.round(avgScore * 10) / 10;

  return { rating: Math.min(10, Math.max(1, rating)), factors };
}

/**
 * Multi-model estimator combining different algorithms
 */
export function multiModelEstimate(
  comparables: Comparable[],
  targetFeatures: PropertyFeatures
): number {
  if (comparables.length === 0) return 0;

  // Model 1: Weighted average by distance
  const distanceWeights = comparables.map((c) => 1 / (1 + c.distance_km));
  const totalDistanceWeight = distanceWeights.reduce((a, b) => a + b, 0);
  const distanceWeighted = comparables.reduce(
    (sum, c, i) => sum + (c.sold_price * distanceWeights[i]),
    0
  ) / totalDistanceWeight;

  // Model 2: Price per sqm adjustment
  const avgPricePerSqm = comparables.reduce(
    (sum, c) => sum + calculatePricePerSqm(c.sold_price, c.houseSizeSqm || c.landSizeSqm),
    0
  ) / comparables.length;
  const sqmAdjusted = avgPricePerSqm * (targetFeatures.houseSizeSqm || targetFeatures.landSizeSqm);

  // Model 3: Feature-adjusted (bedrooms, bathrooms)
  const featureAdjusted = comparables.reduce((sum, c) => {
    const bedroomDiff = Math.abs(c.bedrooms - targetFeatures.bedrooms);
    const bathroomDiff = Math.abs(c.bathrooms - targetFeatures.bathrooms);
    const adjustment = 1 - (bedroomDiff * 0.05 + bathroomDiff * 0.03);
    return sum + c.sold_price * Math.max(0.7, adjustment);
  }, 0) / comparables.length;

  // Combine models with weights
  const finalEstimate = (
    distanceWeighted * 0.4 +
    sqmAdjusted * 0.35 +
    featureAdjusted * 0.25
  );

  return Math.round(finalEstimate / 1000) * 1000;
}

