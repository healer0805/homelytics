"use client";

import { FormEvent, useState, useEffect } from "react";
import ComparableCard from "./ComparableCard";
import { Comparable } from "../utils/calculations";
import AddressAutocomplete from "./AddressAutocomplete";
import { validateAddress, validatePropertyFeatures, ValidationResult } from "../utils/validation";
import PropertyFeaturesForm from "./PropertyFeaturesForm";
import PropertyComparison from "./PropertyComparison";
import RenovationImpact from "./RenovationImpact";
import MarketTrends from "./MarketTrends";
import PropertySummary from "./PropertySummary";
import SaveExport from "./SaveExport";
import {
  PropertyFeatures,
  Comparable as ComparableType,
  calculateConfidenceScore,
  calculateLocationRating,
  multiModelEstimate,
} from "../utils/calculations";
import { generateMarketTrends, MarketTrendData } from "../utils/marketTrends";
import { formatCurrency, detectUserCurrency, Currency } from "../utils/currency";
import { ValuationSummary } from "../utils/propertySummary";

type ValuationToolProps = {
  onValuationComplete?: (address: string) => void;
};

type ValuationResult = {
  address: string;
  estimated_value: number;
  adjusted_value: number; // After renovations
  confidence: { level: "high" | "medium" | "low"; score: number; factors: string[] };
  comparables: ComparableType[];
  locationRating: { rating: number; factors: Array<{ name: string; distance: string; score: number }> };
  marketTrends: MarketTrendData;
  propertyFeatures: PropertyFeatures;
};

// Enhanced mock data generator
const generateMockValuation = (
  address: string,
  features: PropertyFeatures
): ValuationResult => {
  const hash = address.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const basePrice = 400000 + (hash % 300000);
  
  const comparables: ComparableType[] = [];
  const numComparables = 3 + (hash % 3); // 3-5 comparables
  
  for (let i = 0; i < numComparables; i++) {
    const streetNames = ["Oak", "Maple", "Elm", "Pine", "Cedar", "Main", "Park", "First", "Second"];
    const streetTypes = ["St", "Ave", "Rd", "Ln", "Dr"];
    const streetNum = 100 + (hash + i * 17) % 900;
    const streetName = streetNames[(hash + i * 7) % streetNames.length];
    const streetType = streetTypes[(hash + i * 11) % streetTypes.length];
    
    const priceVariation = (hash + i * 23) % 150000 - 75000;
    const soldPrice = Math.max(250000, basePrice + priceVariation);
    const distance = 0.3 + ((hash + i * 13) % 220) / 100;
    
    // Generate mock property features for comparables
    const bedrooms = 2 + ((hash + i * 19) % 4);
    const bathrooms = 1 + ((hash + i * 7) % 3);
    const houseSize = 80 + ((hash + i * 11) % 120);
    const landSize = 200 + ((hash + i * 13) % 400);
    const yearBuilt = 1990 + ((hash + i * 17) % 30);
    
    comparables.push({
      address: `${streetNum} ${streetName} ${streetType}`,
      sold_price: soldPrice,
      distance_km: Math.round(distance * 10) / 10,
      bedrooms,
      bathrooms,
      houseSizeSqm: houseSize,
      landSizeSqm: landSize,
      yearBuilt,
      sold_date: new Date(Date.now() - (hash + i * 7) % 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    });
  }
  
  // Use multi-model estimator
  const estimatedValue = multiModelEstimate(comparables, features);
  const confidence = calculateConfidenceScore(comparables);
  const locationRating = calculateLocationRating(address);
  const marketTrends = generateMarketTrends(address);
  
  return {
    address: address.trim(),
    estimated_value: estimatedValue,
    adjusted_value: estimatedValue,
    confidence,
    comparables,
    locationRating,
    marketTrends,
    propertyFeatures: features,
  };
};

export default function ValuationTool({ onValuationComplete }: ValuationToolProps) {
  const [address, setAddress] = useState("");
  const [propertyFeatures, setPropertyFeatures] = useState<PropertyFeatures>({
    bedrooms: 0,
    bathrooms: 0,
    landSizeSqm: 0,
    houseSizeSqm: 0,
    yearBuilt: 0,
  });
  const [result, setResult] = useState<ValuationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [activeTab, setActiveTab] = useState<"summary" | "comparison" | "renovation" | "trends">("summary");
  const [addressValidation, setAddressValidation] = useState<ValidationResult>({ isValid: true });
  const [featuresValidation, setFeaturesValidation] = useState(true);

  useEffect(() => {
    setCurrency(detectUserCurrency());
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    // Validate address
    const addressValidationResult = validateAddress(address);
    setAddressValidation(addressValidationResult);
    
    if (!addressValidationResult.isValid) {
      setError(addressValidationResult.error || "Please enter a valid property address.");
      return;
    }

    // Validate property features if advanced form is shown and has values
    if (showAdvanced) {
      const featuresValidation = validatePropertyFeatures(propertyFeatures);
      if (!featuresValidation.isValid) {
        setError(featuresValidation.error || "Please check your property details.");
        return;
      }
    }

    setLoading(true);
    setError(null);
    setResult(null);

    setTimeout(() => {
      try {
        const mockData = generateMockValuation(address.trim(), propertyFeatures);
        setResult(mockData);
        if (onValuationComplete) {
          onValuationComplete(mockData.address);
        }
      } catch (err) {
        console.error(err);
        setError("We couldn't generate a valuation right now. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 1200);
  };

  const handleRenovationValueChange = (newValue: number) => {
    if (result) {
      setResult({ ...result, adjusted_value: newValue });
    }
  };

  const handleSave = () => {
    // Refresh recent properties
    window.dispatchEvent(new Event("valuationSaved"));
  };

  const valuationSummary: ValuationSummary | null = result
    ? {
        estimatedValue: result.adjusted_value,
        confidence: result.confidence,
        locationRating: result.locationRating.rating,
        marketTrends: result.marketTrends,
        comparablesCount: result.comparables.length,
        propertyFeatures: { ...result.propertyFeatures, address: result.address },
      }
    : null;

  return (
    <div className="valuation-root">
      <form className="valuation-form" onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="address">
          Property address
        </label>
        <div className="field-row">
          <AddressAutocomplete
            id="address"
            value={address}
            onChange={setAddress}
            onValidationChange={setAddressValidation}
            placeholder="e.g. 123 Example St"
            showValidation={true}
          />
          <button 
            className="primary-button" 
            type="submit" 
            disabled={loading || !addressValidation.isValid || (showAdvanced && !featuresValidation)}
            title={
              !addressValidation.isValid 
                ? addressValidation.error 
                : (showAdvanced && !featuresValidation) 
                  ? "Please fix property details errors"
                  : undefined
            }
          >
            {loading ? "Valuing..." : "Run valuation"}
          </button>
        </div>

        <div className="form-options">
          <button
            type="button"
            className="toggle-advanced"
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            {showAdvanced ? "▼" : "▶"} Advanced Property Details
          </button>
          {showAdvanced && (
            <PropertyFeaturesForm
              features={propertyFeatures}
              onChange={setPropertyFeatures}
              onValidationChange={setFeaturesValidation}
            />
          )}
        </div>

        <p className="field-help">
          This demo uses mocked comparable sales. No actual property data is retrieved.
        </p>
      </form>

      {error && <div className="alert error">{error}</div>}

      {loading && (
        <div className="valuation-loading">
          <div className="spinner" aria-hidden="true" />
          <p>Calculating a comparable-driven estimate for your property…</p>
        </div>
      )}

      {result && !loading && (
        <div className="valuation-results-container">
          {/* Currency Selector */}
          <div className="currency-selector">
            <label htmlFor="currency-select">Currency:</label>
            <select
              id="currency-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className="currency-select"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="AUD">AUD (A$)</option>
              <option value="CAD">CAD (C$)</option>
              <option value="JPY">JPY (¥)</option>
            </select>
          </div>

          {/* Main Valuation Display */}
          <div className="valuation-result">
            <div className="valuation-summary">
              <h3>Estimated value</h3>
              <p className="valuation-price">
                {formatCurrency(result.adjusted_value, currency)}
              </p>
              {result.adjusted_value !== result.estimated_value && (
                <p className="valuation-base-price">
                  Base: {formatCurrency(result.estimated_value, currency)}
                </p>
              )}
              <p className="valuation-confidence">
                Confidence: <strong className={`confidence-${result.confidence.level}`}>
                  {result.confidence.level.toUpperCase()}
                </strong>
                <span className="confidence-score"> ({result.confidence.score}/100)</span>
              </p>
              <p className="valuation-location">
                Location Rating: <strong>{result.locationRating.rating.toFixed(1)}/10</strong>
              </p>
              <p className="valuation-note">
                Estimated using a multi-model approach combining distance-weighted comparables,
                price-per-square-meter analysis, and feature-based adjustments.
              </p>
            </div>

            <div className="valuation-comparables">
              <h3>Comparable properties ({result.comparables.length})</h3>
              <div className="cards-grid">
                {result.comparables.map((c, index) => (
                  <ComparableCard
                    key={`${c.address}-${c.sold_price}-${index}`}
                    comparable={c}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Save & Export */}
          {valuationSummary && (
            <SaveExport valuation={valuationSummary} onSave={handleSave} />
          )}

          {/* Tabs for Additional Features */}
          <div className="valuation-tabs">
            <button
              className={`tab-button ${activeTab === "summary" ? "active" : ""}`}
              onClick={() => setActiveTab("summary")}
            >
              Summary
            </button>
            <button
              className={`tab-button ${activeTab === "comparison" ? "active" : ""}`}
              onClick={() => setActiveTab("comparison")}
            >
              Comparison
            </button>
            <button
              className={`tab-button ${activeTab === "renovation" ? "active" : ""}`}
              onClick={() => setActiveTab("renovation")}
            >
              Renovations
            </button>
            <button
              className={`tab-button ${activeTab === "trends" ? "active" : ""}`}
              onClick={() => setActiveTab("trends")}
            >
              Market Trends
            </button>
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            {activeTab === "summary" && valuationSummary && (
              <PropertySummary summary={valuationSummary} />
            )}

            {activeTab === "comparison" && (
              <PropertyComparison
                targetProperty={{
                  ...result.propertyFeatures,
                  address: result.address,
                  estimatedValue: result.adjusted_value,
                }}
                comparables={result.comparables}
              />
            )}

            {activeTab === "renovation" && (
              <RenovationImpact
                baseValue={result.estimated_value}
                onValueChange={handleRenovationValueChange}
              />
            )}

            {activeTab === "trends" && <MarketTrends trends={result.marketTrends} />}
          </div>
        </div>
      )}
    </div>
  );
}
