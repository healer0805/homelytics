type HeroProps = {
  onGetStarted: () => void;
};

export default function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">welcome to Homelytics</h1>
        <p className="hero-subtitle">
          description of what it is
        </p>
      </div>
      <div className="hero-cta-wrapper">
        <button className="primary-button hero-cta" type="button" onClick={onGetStarted}>
          get started valuing today
        </button>
      </div>
    </section>
  );
}


