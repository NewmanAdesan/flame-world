import { useFadeUp } from '../../hooks/useFadeUp';

export const OurApproach: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="our-story section-pad">
      <div className="section-inner">
        <span className="section-eyebrow fade-up">Our Approach</span>
        <h2 className="section-headline fade-up">
          Simple Goal. <span>Consistent Execution.</span>
        </h2>
        <p className="section-subline fade-up">
          Our goal has never changed — dependable wholesale supply,
          friendly service, and pricing that works for independent retailers.
        </p>
        <div className="story-grid fade-up">
          <div className="story-block">
            <span className="story-block-eyebrow">Relationships</span>
            <p className="story-block-title">People over process</p>
            <p className="story-block-text">
              Because we're family-run, we focus strongly on the people
              we work with — not just the transactions. Every customer
              matters to us individually.
            </p>
          </div>
          <div className="story-block">
            <span className="story-block-eyebrow">Reliability</span>
            <p className="story-block-title">Stock when you need it</p>
            <p className="story-block-text">
              Consistent availability is the foundation of everything.
              If you can't get the products you need, nothing else matters.
              We take that seriously.
            </p>
          </div>
          <div className="story-block">
            <span className="story-block-eyebrow">Long-term</span>
            <p className="story-block-title">Built for the long run</p>
            <p className="story-block-text">
              We're not interested in one-off transactions. We want to
              be the supplier you rely on month after month — and
              we operate accordingly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
