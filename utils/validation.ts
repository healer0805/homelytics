// Validation utilities for property address and form inputs

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validate property address
 * Basic validation: not empty, minimum length, contains at least a number or street name
 */
export function validateAddress(address: string): ValidationResult {
  const trimmed = address.trim();

  // Check if empty
  if (!trimmed) {
    return {
      isValid: false,
      error: "Property address is required",
    };
  }

  // Check minimum length
  if (trimmed.length < 5) {
    return {
      isValid: false,
      error: "Address must be at least 5 characters long",
    };
  }

  // Check if it looks like an address (contains at least one number or common street words)
  const hasNumber = /\d/.test(trimmed);
  const hasStreetWord = /\b(street|st|avenue|ave|road|rd|lane|ln|drive|dr|boulevard|blvd|way|court|ct|place|pl|circle|cir)\b/i.test(trimmed);
  
  if (!hasNumber && !hasStreetWord) {
    return {
      isValid: false,
      error: "Please enter a valid address (e.g., 123 Main Street)",
    };
  }

  // Check for suspicious patterns (too many special characters)
  const specialCharCount = (trimmed.match(/[!@#$%^&*()_+=\[\]{};':"\\|,.<>\/?]/g) || []).length;
  if (specialCharCount > trimmed.length * 0.3) {
    return {
      isValid: false,
      error: "Address contains too many special characters",
    };
  }

  // Check maximum length
  if (trimmed.length > 200) {
    return {
      isValid: false,
      error: "Address is too long (maximum 200 characters)",
    };
  }

  return {
    isValid: true,
  };
}

/**
 * Validate property features
 */
export function validatePropertyFeatures(features: {
  bedrooms: number;
  bathrooms: number;
  landSizeSqm: number;
  houseSizeSqm: number;
  yearBuilt: number;
}): ValidationResult {
  // Bedrooms validation
  if (features.bedrooms < 0 || features.bedrooms > 20) {
    return {
      isValid: false,
      error: "Number of bedrooms must be between 0 and 20",
    };
  }

  // Bathrooms validation
  if (features.bathrooms < 0 || features.bathrooms > 20) {
    return {
      isValid: false,
      error: "Number of bathrooms must be between 0 and 20",
    };
  }

  // Size validation
  if (features.houseSizeSqm < 0 || features.houseSizeSqm > 10000) {
    return {
      isValid: false,
      error: "House size must be between 0 and 10,000 m²",
    };
  }

  if (features.landSizeSqm < 0 || features.landSizeSqm > 100000) {
    return {
      isValid: false,
      error: "Land size must be between 0 and 100,000 m²",
    };
  }

  // Year built validation
  const currentYear = new Date().getFullYear();
  if (features.yearBuilt > 0 && (features.yearBuilt < 1800 || features.yearBuilt > currentYear)) {
    return {
      isValid: false,
      error: `Year built must be between 1800 and ${currentYear}`,
    };
  }

  return {
    isValid: true,
  };
}

