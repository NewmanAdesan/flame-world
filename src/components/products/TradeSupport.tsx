import { useFadeUp } from '../../hooks/useFadeUp';

export const TradeSupport: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="trade-support">
      <div className="trade-inner">
        <span className="trade-eyebrow fade-up">Trade Supply Support</span>
        <h2 className="trade-headline fade-up">
          Ready to Start <span>Ordering?</span>
        </h2>
        <p className="trade-subline fade-up">
          We supply independent retailers with everything they need to
          keep shelves stocked and customers satisfied.
        </p>

        <div className="trade-items fade-up">
          <div className="trade-item">
            <div className="trade-item-icon">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7l3 3 7-7" stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="trade-item-text">Consistent stock availability</span>
          </div>
          <div className="trade-item">
            <div className="trade-item-icon">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7l3 3 7-7" stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="trade-item-text">Competitive wholesale pricing</span>
          </div>
          <div className="trade-item">
            <div className="trade-item-icon">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7l3 3 7-7" stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="trade-item-text">Friendly, responsive service</span>
          </div>
          <div className="trade-item">
            <div className="trade-item-icon">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7l3 3 7-7" stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="trade-item-text">Reliable communication</span>
          </div>
        </div>

        <div className="trade-cta-buttons fade-up">
          <a href="mailto:Sadikabrar38@gmail.com?subject=Trade%20Account%20Enquiry" className="btn-trade-primary" style={{ width: 'max-content' }}>
            Open a Trade Account
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7h9M7.5 3.5l4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="mailto:Sadikabrar38@gmail.com?subject=Product%20Information%20Request" className="btn-trade-ghost">
            Request Product Information
          </a>
        </div>
      </div>
    </section>
  );
};
