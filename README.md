# Homelytics Frontend

A modern property valuation platform built with Next.js and TypeScript. Get instant property valuations powered by multi-model analysis, comparable properties, and market trends.

## Features

- 🏠 **Instant Property Valuation** - Get accurate property estimates using a comprehensive multi-model approach
- 📊 **Comparable Analysis** - View and compare with similar properties in the area
- 📈 **Market Trends** - Track local market movements and sales activity
- 🔧 **Renovation Impact** - Calculate how renovations affect property value
- 💾 **Save & Export** - Save valuations to your dashboard and export reports
- 🌍 **Multi-Currency Support** - View valuations in USD, EUR, GBP, AUD, CAD, or JPY
- 📍 **Location Rating** - Get insights on proximity to schools, transport, and amenities
- ✅ **Address Autocomplete** - Smart address input with validation

## Tech Stack

- **Framework**: Next.js 14.2.5
- **Language**: TypeScript 5.6.2
- **UI Library**: React 18.3.1
- **Styling**: CSS Modules
- **Linting**: ESLint with Next.js config

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server (after building)
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
frontend/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/             # React components
│   ├── AddressAutocomplete.tsx
│   ├── ComparableCard.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── MarketTrends.tsx
│   ├── PropertyComparison.tsx
│   ├── PropertyFeaturesForm.tsx
│   ├── PropertySummary.tsx
│   ├── RecentProperties.tsx
│   ├── RenovationImpact.tsx
│   ├── SaveExport.tsx
│   ├── ValuationTool.tsx
│   └── WhyHomelytics.tsx
└── utils/                  # Utility functions
    ├── calculations.ts     # Valuation calculations
    ├── currency.ts         # Currency formatting
    ├── marketTrends.ts     # Market trend data
    ├── propertySummary.ts  # Property summary generation
    ├── renovationImpact.ts # Renovation calculations
    └── validation.ts       # Form validation
```

## Key Components

### ValuationTool
The main valuation component that handles:
- Address input with autocomplete
- Property features form (bedrooms, bathrooms, size, etc.)
- Multi-model estimation algorithm
- Confidence scoring
- Location rating calculation

### PropertyComparison
Compare your property with similar properties (comparables) including:
- Price per square meter analysis
- Feature differences
- Distance from comparables

### MarketTrends
Display local market trends including:
- Price movement direction and percentage
- Sales activity levels
- Market trend scores

### RenovationImpact
Calculate the impact of renovations on property value with various renovation options.

## Valuation Methodology

The platform uses a multi-model approach combining:

1. **Distance-Weighted Comparables (40%)** - Properties closer to the target are weighted more heavily
2. **Price-per-Square-Meter Adjustment (35%)** - Adjusts based on property size
3. **Feature-Based Comparison (25%)** - Accounts for bedrooms, bathrooms, and other features

## Confidence Scoring

Valuations include a confidence score (0-100) based on:
- Number of comparable properties
- Price consistency among comparables
- Distance to comparables
- Recency of sales data

## Development Notes

- This is a demo application using **mocked data** for property valuations
- No actual property data is retrieved from external APIs
- All comparables and market trends are generated algorithmically for demonstration purposes

## License

Private - All rights reserved

## Copyright

© 2024 Homelytics. All rights reserved.

