// Renovation impact estimation

export type RenovationType =
  | "kitchen"
  | "bathroom"
  | "flooring"
  | "painting"
  | "landscaping"
  | "roofing"
  | "windows"
  | "heating"
  | "electrical"
  | "plumbing";

export interface Renovation {
  type: RenovationType;
  cost: number;
  quality: "basic" | "standard" | "premium";
}

export const RENOVATION_IMPACT_MULTIPLIERS: Record<RenovationType, {
  basic: number;
  standard: number;
  premium: number;
}> = {
  kitchen: { basic: 0.08, standard: 0.12, premium: 0.18 },
  bathroom: { basic: 0.05, standard: 0.08, premium: 0.12 },
  flooring: { basic: 0.03, standard: 0.05, premium: 0.08 },
  painting: { basic: 0.02, standard: 0.03, premium: 0.04 },
  landscaping: { basic: 0.03, standard: 0.05, premium: 0.08 },
  roofing: { basic: 0.04, standard: 0.06, premium: 0.09 },
  windows: { basic: 0.03, standard: 0.05, premium: 0.07 },
  heating: { basic: 0.02, standard: 0.04, premium: 0.06 },
  electrical: { basic: 0.02, standard: 0.03, premium: 0.05 },
  plumbing: { basic: 0.02, standard: 0.03, premium: 0.05 },
};

/**
 * Calculate property value adjustment based on renovations
 */
export function calculateRenovationImpact(
  baseValue: number,
  renovations: Renovation[]
): {
  adjustedValue: number;
  totalCost: number;
  valueIncrease: number;
  roi: number;
  breakdown: Array<{
    type: string;
    cost: number;
    valueIncrease: number;
  }>;
} {
  let totalCost = 0;
  let totalValueIncrease = 0;
  const breakdown: Array<{ type: string; cost: number; valueIncrease: number }> = [];

  renovations.forEach((renovation) => {
    const multiplier = RENOVATION_IMPACT_MULTIPLIERS[renovation.type][renovation.quality];
    const valueIncrease = baseValue * multiplier;
    
    totalCost += renovation.cost;
    totalValueIncrease += valueIncrease;
    
    breakdown.push({
      type: renovation.type.charAt(0).toUpperCase() + renovation.type.slice(1),
      cost: renovation.cost,
      valueIncrease: Math.round(valueIncrease),
    });
  });

  const adjustedValue = baseValue + totalValueIncrease;
  const roi = totalCost > 0 ? ((totalValueIncrease - totalCost) / totalCost) * 100 : 0;

  return {
    adjustedValue: Math.round(adjustedValue),
    totalCost: Math.round(totalCost),
    valueIncrease: Math.round(totalValueIncrease),
    roi: Math.round(roi * 10) / 10,
    breakdown,
  };
}

