import { useFadeUp } from '../../hooks/useFadeUp';

export const WhyOurRange: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="why-range section-pad">
      <div className="section-inner">
        <span className="section-eyebrow fade-up">Why Retailers Choose Our Range</span>
        <h2 className="section-headline fade-up">
          Stocked to <span>Sell. Priced to Margin.</span>
        </h2>
        <p className="section-subline fade-up">
          We focus on items that support your business — not just fill your shelves.
        </p>
        <div className="why-range-grid fade-up">
          <div className="why-card">
            <div className="why-card-check">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5l2.5 2.5 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="why-card-title">Sell quickly</p>
              <p className="why-card-desc">Products with proven, consistent demand in convenience retail environments.</p>
            </div>
          </div>
          <div className="why-card">
            <div className="why-card-check">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5l2.5 2.5 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="why-card-title">Strong resale value</p>
              <p className="why-card-desc">Wholesale pricing structured to protect your retail margins on every line.</p>
            </div>
          </div>
          <div className="why-card">
            <div className="why-card-check">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5l2.5 2.5 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="why-card-title">Repeat customer purchases</p>
              <p className="why-card-desc">Items customers come back for regularly — building habitual footfall.</p>
            </div>
          </div>
          <div className="why-card">
            <div className="why-card-check">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5l2.5 2.5 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="why-card-title">Shelf efficiency</p>
              <p className="why-card-desc">No dead stock taking up space. Every product earns its position on your shelves.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
