import { useFadeUp } from '../../hooks/useFadeUp';
import { reasons } from '../../data/reasons';

export const WhyChooseUs: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="why-choose section-pad">
      <div className="section-inner">
        <span className="section-eyebrow fade-up">Why Choose Us</span>
        <h2 className="section-headline fade-up">
          A Wholesale Partner {` `}
          <span>Built Around Your Needs</span>
        </h2>
        <p className="section-subline fade-up">
          We're not a large distributor managing thousands of accounts.
          We're a family business — and that changes how we work.
        </p>
        <div className="why-grid">
          <div className="reasons-list fade-up">
            {reasons.map((r, index) => (
              <div key={index} className="reason-item">
                <div className="reason-check">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5l2.5 2.5 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="reason-text">{r}</span>
              </div>
            ))}
          </div>
          <div className="why-closing fade-up">
            <p className="why-closing-quote">
              Because we operate as a family business, every customer
              matters — not just as an account, but as a relationship
              we're invested in keeping.
            </p>
            <p className="why-closing-sub">
              That means when you call, someone answers. When stock
              matters, we make it available. When something needs
              resolving, we resolve it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
