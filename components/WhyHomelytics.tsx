"use client";

import { useState } from "react";

export default function WhyHomelytics() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const features = [
    {
      icon: "📍",
      title: "Comparable-first approach",
      description:
        "Every estimate is grounded in nearby comparable properties, with distance and price level baked into the calculation.",
    },
    {
      icon: "📊",
      title: "Transparent confidence score",
      description:
        "See whether your valuation is driven by tight, consistent comps or a wider spread of recent sales.",
    },
    {
      icon: "🚀",
      title: "Future-ready platform",
      description:
        "This MVP uses mocked data today, but is architected for live data, richer models, and deep market analytics tomorrow.",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % features.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + features.length) % features.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="why-grid">
      <div className="why-intro">
        <h2 className="section-title">Why we recommend Homelytics?</h2>
        <p className="section-lead">
          Homelytics is built to give homeowners and real estate professionals a calm,
          confidence-inspiring view of value. No endless forms — just the key insights,
          in seconds.
        </p>
      </div>
      <div className="why-carousel-wrapper">
        <div className="why-carousel-container">
          <div
            className="why-carousel-track"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {features.map((feature, index) => (
              <div key={index} className="why-carousel-slide">
                <div className="why-item">
                  <div className="why-item-icon">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="why-carousel-controls">
          <button
            className="why-carousel-button"
            onClick={prevSlide}
            aria-label="Previous slide"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className="why-carousel-dots">
            {features.map((_, index) => (
              <button
                key={index}
                className={`why-carousel-dot ${
                  index === currentIndex ? "active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          <button
            className="why-carousel-button"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.5 15L12.5 10L7.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}


