import { useFadeUp } from '../../hooks/useFadeUp';
import { retailers } from '../../data/retailers';

export const WhoWeSupply: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="who-supply section-pad">
      <div className="section-inner">
        <span className="section-eyebrow fade-up">Who We Supply</span>
        <h2 className="section-headline fade-up">
          Supporting Independent{` `}
          <span>Retailers Across the UK</span>
        </h2>
        <p className="section-subline fade-up">
          Whether you're running one store or several, we provide
          consistent, dependable supply you can build your business around.
        </p>
        <div className="who-supply-grid">
          <div className="retailer-list fade-up">
            {retailers.map((name, index) => (
              <div key={index} className="retailer-item">
                <div className="retailer-icon">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <path d="M2 6.5l3 3 6-6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="retailer-name">{name}</span>
              </div>
            ))}
          </div>
          <div className="who-callout fade-up">
            <p className="who-callout-title">Single store or multiple locations?</p>
            <p className="who-callout-text">
              We work with retailers of all sizes — from a single off-licence
              to owners managing several stores. The same reliability,
              the same responsiveness, whatever your scale.
            </p>
            <div className="who-callout-highlight">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1.5L2.5 4v5c0 3.5 2.2 6 5.5 7 3.3-1 5.5-3.5 5.5-7V4L8 1.5Z" stroke="#f97316" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M5.5 8l2 2 3.5-3.5" stroke="#f97316" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Consistent supply — whatever your size</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
