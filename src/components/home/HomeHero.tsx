import { useFadeUp } from '../../hooks/useFadeUp';

export const HomeHero: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="hero">
      <div className="hero-inner">
        <div className="hero-badge fade-up">
          <div className="hero-badge-dot" />
          <span className="hero-badge-text">UK Wholesale Supplier</span>
        </div>
        <h1 className="hero-headline fade-up">
          Reliable Wholesale Supply
          for UK <span>Convenience Stores</span>
        </h1>
        <p className="hero-subline fade-up">
          A <strong>family-run wholesaler</strong> supplying confectionery,
          drinks, personal care, and everyday essentials to independent
          shops across the UK.
        </p>
        <div className="hero-buttons fade-up">
          <a href="mailto:Sadikabrar38@gmail.com?subject=Trade%20Account%20Enquiry" className="btn-primary">
            Open a Trade Account
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7h9M7.5 3.5l4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="mailto:Sadikabrar38@gmail.com?subject=General%20Enquiry" className="btn-secondary">
            Contact Our Team
          </a>
        </div>
        <div className="hero-metrics fade-up">
          <div className="hero-metric">
            <span className="hero-metric-value">100+</span>
            <span className="hero-metric-label">Product Lines</span>
          </div>
          <div className="hero-metric">
            <span className="hero-metric-value">6</span>
            <span className="hero-metric-label">Categories</span>
          </div>
          <div className="hero-metric">
            <span className="hero-metric-value">5+</span>
            <span className="hero-metric-label">Retailer Types</span>
          </div>
          <div className="hero-metric">
            <span className="hero-metric-value">UK</span>
            <span className="hero-metric-label">Nationwide</span>
          </div>
        </div>
      </div>
    </section>
  );
};
