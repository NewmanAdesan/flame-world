import { useFadeUp } from '../../hooks/useFadeUp';

export const AboutCTA: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="cta-section">
      <div className="cta-inner">
        <span className="cta-eyebrow fade-up">Partner With Us</span>
        <h2 className="cta-headline fade-up">
          Experience the difference of a {` `}
          <span>family-run wholesaler</span>
        </h2>
        <p className="cta-subline fade-up">
          Open a trade account today. We'd love to learn about your business
          and see how we can support you.
        </p>
        <div className="cta-buttons fade-up">
          <a href="mailto:Sadikabrar38@gmail.com?subject=Trade%20Account%20Enquiry" className="btn-cta-primary">
            Open a Trade Account
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7h9M7.5 3.5l4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="mailto:Sadikabrar38@gmail.com?subject=Contact%20Enquiry" className="btn-cta-ghost">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};
