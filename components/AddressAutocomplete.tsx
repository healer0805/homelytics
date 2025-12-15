"use client";

import { useState, useEffect, useRef } from "react";
import { validateAddress, ValidationResult } from "../utils/validation";

export interface AddressSuggestion {
  address: string;
  placeId: string;
}

type AddressAutocompleteProps = {
  value: string;
  onChange: (address: string) => void;
  onSelect?: (address: string) => void;
  onValidationChange?: (result: ValidationResult) => void;
  placeholder?: string;
  id?: string;
  showValidation?: boolean;
};

// Mock address suggestions (in production, use Google Maps API)
const MOCK_SUGGESTIONS: string[] = [
  "123 Main Street, New York, NY",
  "456 Oak Avenue, Los Angeles, CA",
  "789 Elm Road, Chicago, IL",
  "321 Pine Drive, Houston, TX",
  "654 Maple Lane, Phoenix, AZ",
  "987 Cedar Boulevard, Philadelphia, PA",
  "147 Birch Street, San Antonio, TX",
  "258 Spruce Avenue, San Diego, CA",
  "369 Willow Road, Dallas, TX",
  "741 Ash Drive, San Jose, CA",
];

export default function AddressAutocomplete({
  value,
  onChange,
  onSelect,
  onValidationChange,
  placeholder = "e.g. 123 Example St",
  id,
  showValidation = true,
}: AddressAutocompleteProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [validation, setValidation] = useState<ValidationResult>({ isValid: true });
  const [touched, setTouched] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Validate address when value changes
  useEffect(() => {
    if (touched || value.length > 0) {
      const validationResult = validateAddress(value);
      setValidation(validationResult);
      if (onValidationChange) {
        onValidationChange(validationResult);
      }
    }
  }, [value, touched, onValidationChange]);

  useEffect(() => {
    if (value.length >= 2) {
      const filtered = MOCK_SUGGESTIONS.filter((addr) =>
        addr.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [value]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
    setSelectedIndex(-1);
    if (!touched) {
      setTouched(true);
    }
  };

  const handleBlur = () => {
    setTouched(true);
    const validationResult = validateAddress(value);
    setValidation(validationResult);
    if (onValidationChange) {
      onValidationChange(validationResult);
    }
  };

  const handleSelect = (address: string) => {
    onChange(address);
    setShowSuggestions(false);
    setTouched(true);
    const validationResult = validateAddress(address);
    setValidation(validationResult);
    if (onValidationChange) {
      onValidationChange(validationResult);
    }
    if (onSelect) {
      onSelect(address);
    }
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : prev));
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
          handleSelect(suggestions[selectedIndex]);
        }
        break;
      case "Escape":
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const showError = showValidation && touched && !validation.isValid;

  return (
    <div className="address-autocomplete-wrapper">
      <input
        ref={inputRef}
        id={id}
        type="text"
        className={`text-input ${showError ? "input-error" : ""} ${touched && validation.isValid ? "input-valid" : ""}`}
        placeholder={placeholder}
        value={value}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        onFocus={() => value.length >= 2 && suggestions.length > 0 && setShowSuggestions(true)}
        autoComplete="off"
        aria-invalid={showError}
        aria-describedby={showError ? `${id}-error` : undefined}
      />
      {showError && validation.error && (
        <div id={`${id}-error`} className="input-error-message" role="alert">
          {validation.error}
        </div>
      )}
      {showSuggestions && suggestions.length > 0 && (
        <div ref={suggestionsRef} className="address-suggestions">
          {suggestions.map((suggestion, index) => (
            <button
              key={suggestion}
              type="button"
              className={`address-suggestion-item ${
                index === selectedIndex ? "selected" : ""
              }`}
              onClick={() => handleSelect(suggestion)}
              onMouseEnter={() => setSelectedIndex(index)}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8 0C5.2 0 3 2.2 3 5C3 8.5 8 16 8 16S13 8.5 13 5C13 2.2 10.8 0 8 0ZM8 7C7.1 7 6.3 6.6 5.8 6C5.3 5.4 5 4.7 5 4C5 2.3 6.3 1 8 1S11 2.3 11 4C11 4.7 10.7 5.4 10.2 6C9.7 6.6 8.9 7 8 7Z"
                  fill="currentColor"
                />
              </svg>
              <span>{suggestion}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

