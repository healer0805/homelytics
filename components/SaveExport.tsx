"use client";

import { useState } from "react";
import { ValuationSummary } from "../utils/propertySummary";

type SaveExportProps = {
  valuation: ValuationSummary;
  onSave?: (valuation: ValuationSummary) => void;
};

export default function SaveExport({ valuation, onSave }: SaveExportProps) {
  const [saved, setSaved] = useState(false);
  const [exporting, setExporting] = useState(false);

  const handleSave = () => {
    // Save to localStorage (mock - in production, save to backend)
    const savedValuations = JSON.parse(
      localStorage.getItem("savedValuations") || "[]"
    );
    savedValuations.push({
      ...valuation,
      savedAt: new Date().toISOString(),
      id: Date.now().toString(),
    });
    localStorage.setItem("savedValuations", JSON.stringify(savedValuations));
    setSaved(true);
    if (onSave) {
      onSave(valuation);
    }
    setTimeout(() => setSaved(false), 3000);
  };

  const handleExportPDF = () => {
    setExporting(true);
    // Mock PDF export - in production, use a library like jsPDF or html2pdf
    setTimeout(() => {
      const content = `
        PROPERTY VALUATION REPORT
        ========================
        
        Property Address: ${valuation.propertyFeatures.address || "N/A"}
        Estimated Value: $${valuation.estimatedValue.toLocaleString()}
        Confidence: ${valuation.confidence.level.toUpperCase()}
        Location Rating: ${valuation.locationRating.toFixed(1)}/10
        Comparables Used: ${valuation.comparablesCount}
        
        Property Features:
        - Bedrooms: ${valuation.propertyFeatures.bedrooms}
        - Bathrooms: ${valuation.propertyFeatures.bathrooms}
        - House Size: ${valuation.propertyFeatures.houseSizeSqm} m²
        - Land Size: ${valuation.propertyFeatures.landSizeSqm} m²
        - Year Built: ${valuation.propertyFeatures.yearBuilt}
        
        Generated: ${new Date().toLocaleString()}
      `;
      
      const blob = new Blob([content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `valuation-${Date.now()}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setExporting(false);
    }, 1000);
  };

  return (
    <div className="save-export">
      <div className="save-export-buttons">
        <button
          type="button"
          className={`save-button ${saved ? "saved" : ""}`}
          onClick={handleSave}
        >
          {saved ? (
            <>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M13.5 4L6 11.5L2.5 8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Saved
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M13 4H3C2.4 4 2 4.4 2 5V13C2 13.6 2.4 14 3 14H13C13.6 14 14 13.6 14 13V5C14 4.4 13.6 4 13 4Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11 2V6M5 2V6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Save to Dashboard
            </>
          )}
        </button>
        <button
          type="button"
          className="export-button"
          onClick={handleExportPDF}
          disabled={exporting}
        >
          {exporting ? (
            "Exporting..."
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M14 10V13C14 13.6 13.6 14 13 14H3C2.4 14 2 13.6 2 13V10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 2V10M8 10L5.5 7.5M8 10L10.5 7.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Export PDF
            </>
          )}
        </button>
      </div>
    </div>
  );
}

