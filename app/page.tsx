"use client";

import { useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import RecentProperties from "../components/RecentProperties";
import WhyHomelytics from "../components/WhyHomelytics";
import ValuationTool from "../components/ValuationTool";

export default function HomePage() {
  const [lastValuationAddress, setLastValuationAddress] = useState<string | null>(null);

  return (
    <div className="app-root">
      <Header />
      <main className="app-main">
        <Hero onGetStarted={() => {
          const el = document.getElementById("valuation-section");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }} />

        <div className="bottom-sections">
          <section className="section section-left">
            <h2 className="section-title">Recently valued properties</h2>
            <RecentProperties lastAddress={lastValuationAddress} />
          </section>

          <section className="section section-right">
            <WhyHomelytics />
          </section>
        </div>

        <section className="section muted" id="valuation-section">
          <h2 className="section-title">Instant valuation, powered by Homelytics</h2>
          <ValuationTool onValuationComplete={(address) => setLastValuationAddress(address)} />
        </section>
      </main>
      <footer className="app-footer">
        <span>© {new Date().getFullYear()} Homelytics. All rights reserved.</span>
      </footer>
    </div>
  );
}


