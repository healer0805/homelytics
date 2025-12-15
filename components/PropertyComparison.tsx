"use client";

import { Comparable, PropertyFeatures, calculatePricePerSqm } from "../utils/calculations";
import { formatCurrency } from "../utils/currency";

type PropertyComparisonProps = {
  targetProperty: PropertyFeatures & { address: string; estimatedValue: number };
  comparables: Comparable[];
};

export default function PropertyComparison({
  targetProperty,
  comparables,
}: PropertyComparisonProps) {
  const targetPricePerSqm = calculatePricePerSqm(
    targetProperty.estimatedValue,
    targetProperty.houseSizeSqm || targetProperty.landSizeSqm || 1
  );

  return (
    <div className="property-comparison">
      <h3 className="section-subtitle">Your Property vs Comparables</h3>
      
      <div className="comparison-table-wrapper">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Property</th>
              <th>Price</th>
              <th>Price/m²</th>
              <th>Bedrooms</th>
              <th>Bathrooms</th>
              <th>Size (m²)</th>
              <th>Distance</th>
            </tr>
          </thead>
          <tbody>
            <tr className="target-property-row">
              <td>
                <strong>{targetProperty.address}</strong>
                <span className="property-badge">Your Property</span>
              </td>
              <td>
                <strong>{formatCurrency(targetProperty.estimatedValue)}</strong>
              </td>
              <td>
                <strong>{formatCurrency(targetPricePerSqm)}/m²</strong>
              </td>
              <td>{targetProperty.bedrooms}</td>
              <td>{targetProperty.bathrooms}</td>
              <td>{targetProperty.houseSizeSqm || targetProperty.landSizeSqm || "-"}</td>
              <td>-</td>
            </tr>
            {comparables.map((comp, index) => {
              const compPricePerSqm = calculatePricePerSqm(
                comp.sold_price,
                comp.houseSizeSqm || comp.landSizeSqm || 1
              );
              const priceDiff = ((comp.sold_price - targetProperty.estimatedValue) / targetProperty.estimatedValue) * 100;
              
              return (
                <tr key={index} className="comparable-row">
                  <td>{comp.address}</td>
                  <td>
                    {formatCurrency(comp.sold_price)}
                    {priceDiff !== 0 && (
                      <span className={`price-diff ${priceDiff > 0 ? "higher" : "lower"}`}>
                        {priceDiff > 0 ? "+" : ""}{priceDiff.toFixed(1)}%
                      </span>
                    )}
                  </td>
                  <td>{formatCurrency(compPricePerSqm)}/m²</td>
                  <td>{comp.bedrooms}</td>
                  <td>{comp.bathrooms}</td>
                  <td>{comp.houseSizeSqm || comp.landSizeSqm || "-"}</td>
                  <td>{comp.distance_km.toFixed(1)} km</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

