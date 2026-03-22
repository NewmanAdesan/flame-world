import { useFadeUp } from '../../hooks/useFadeUp';

export const HomeCTA: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="cta-section">
      <div className="cta-inner">
        <span className="cta-eyebrow fade-up">Get Started</span>
        <h2 className="cta-headline fade-up">
          Looking for a dependable
          {` `}
          <span>wholesale partner?</span>
        </h2>
        <p className="cta-subline fade-up">
          Open a trade account today and start ordering with confidence.
          We're ready to support your business.
        </p>
        <div className="cta-buttons fade-up">
          <a href="mailto:Sadikabrar38@gmail.com?subject=Trade%20Account%20Enquiry" className="btn-cta-primary">
            Contact Us Today
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7h9M7.5 3.5l4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="mailto:Sadikabrar38@gmail.com?subject=Product%20Information%20Request" className="btn-cta-ghost">
            Request Product Info
          </a>
        </div>
      </div>
    </section>
  );
};
