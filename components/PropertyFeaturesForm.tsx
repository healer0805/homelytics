"use client";

import { PropertyFeatures } from "../utils/calculations";
import { validatePropertyFeatures } from "../utils/validation";

type PropertyFeaturesFormProps = {
  features: PropertyFeatures;
  onChange: (features: PropertyFeatures) => void;
  onValidationChange?: (isValid: boolean) => void;
};

export default function PropertyFeaturesForm({
  features,
  onChange,
  onValidationChange,
}: PropertyFeaturesFormProps) {
  const updateFeature = (key: keyof PropertyFeatures, value: number) => {
    const updated = { ...features, [key]: value };
    onChange(updated);
    
    // Validate on change
    if (onValidationChange) {
      const validation = validatePropertyFeatures(updated);
      onValidationChange(validation.isValid);
    }
  };

  return (
    <div className="property-features-form">
      <h3 className="form-section-title">Property Details</h3>
      <div className="features-grid">
        <div className="feature-field">
          <label className="field-label" htmlFor="bedrooms">
            Bedrooms
          </label>
          <input
            id="bedrooms"
            type="number"
            min="0"
            max="20"
            className="number-input"
            value={features.bedrooms || ""}
            onChange={(e) => updateFeature("bedrooms", parseInt(e.target.value) || 0)}
          />
        </div>

        <div className="feature-field">
          <label className="field-label" htmlFor="bathrooms">
            Bathrooms
          </label>
          <input
            id="bathrooms"
            type="number"
            min="0"
            max="20"
            step="0.5"
            className="number-input"
            value={features.bathrooms || ""}
            onChange={(e) => updateFeature("bathrooms", parseFloat(e.target.value) || 0)}
          />
        </div>

        <div className="feature-field">
          <label className="field-label" htmlFor="houseSize">
            House Size (m²)
          </label>
          <input
            id="houseSize"
            type="number"
            min="0"
            className="number-input"
            value={features.houseSizeSqm || ""}
            onChange={(e) => updateFeature("houseSizeSqm", parseFloat(e.target.value) || 0)}
            placeholder="Living area"
          />
        </div>

        <div className="feature-field">
          <label className="field-label" htmlFor="landSize">
            Land Size (m²)
          </label>
          <input
            id="landSize"
            type="number"
            min="0"
            className="number-input"
            value={features.landSizeSqm || ""}
            onChange={(e) => updateFeature("landSizeSqm", parseFloat(e.target.value) || 0)}
            placeholder="Lot size"
          />
        </div>

        <div className="feature-field">
          <label className="field-label" htmlFor="yearBuilt">
            Year Built
          </label>
          <input
            id="yearBuilt"
            type="number"
            min="1800"
            max={new Date().getFullYear()}
            className="number-input"
            value={features.yearBuilt || ""}
            onChange={(e) => updateFeature("yearBuilt", parseInt(e.target.value) || 0)}
            placeholder="e.g. 2010"
          />
        </div>
      </div>
    </div>
  );
}

