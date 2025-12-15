import { Comparable, calculatePricePerSqm } from "../utils/calculations";
import { formatCurrency } from "../utils/currency";

type ComparableCardProps = {
  comparable: Comparable;
};

export default function ComparableCard({ comparable }: ComparableCardProps) {
  const pricePerSqm = calculatePricePerSqm(
    comparable.sold_price,
    comparable.houseSizeSqm || comparable.landSizeSqm || 1
  );

  return (
    <article className="comparable-card">
      <h3 className="property-address">{comparable.address}</h3>
      <p className="property-estimate">
        Sold price
        <span>{formatCurrency(comparable.sold_price)}</span>
      </p>
      <div className="property-details">
        {comparable.bedrooms > 0 && (
          <span className="property-detail">
            {comparable.bedrooms} bed{comparable.bedrooms !== 1 ? "s" : ""}
          </span>
        )}
        {comparable.bathrooms > 0 && (
          <span className="property-detail">
            {comparable.bathrooms} bath{comparable.bathrooms !== 1 ? "s" : ""}
          </span>
        )}
        {(comparable.houseSizeSqm > 0 || comparable.landSizeSqm > 0) && (
          <span className="property-detail">
            {comparable.houseSizeSqm || comparable.landSizeSqm} m²
          </span>
        )}
      </div>
      <p className="property-meta">
        <span>Distance: <strong>{comparable.distance_km.toFixed(1)} km</strong></span>
        {pricePerSqm > 0 && (
          <span className="price-per-sqm">
            {formatCurrency(pricePerSqm)}/m²
          </span>
        )}
      </p>
      {comparable.sold_date && (
        <p className="property-date">
          Sold: {new Date(comparable.sold_date).toLocaleDateString()}
        </p>
      )}
    </article>
  );
}

export type { Comparable };


