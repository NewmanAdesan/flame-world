import { useFadeUp } from '../../hooks/useFadeUp';

export const WhatToExpect: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="what-to-expect">
      <div className="expect-inner">
        <span className="expect-eyebrow fade-up">What Happens Next</span>
        <h2 className="expect-headline fade-up">
          Simple Process. <span>Fast Response.</span>
        </h2>
        <p className="expect-subline fade-up">
          Getting started with FLAME WORLD LIMITED is straightforward —
          no lengthy forms, no complicated onboarding.
        </p>
        <div className="expect-steps fade-up">
          <div className="expect-step">
            <div className="expect-step-number">1</div>
            <div>
              <p className="expect-step-title">Send your enquiry</p>
              <p className="expect-step-desc">Drop us an email with your business name and what you're looking for.</p>
            </div>
          </div>
          <div className="expect-step">
            <div className="expect-step-number">2</div>
            <div>
              <p className="expect-step-title">We get back to you</p>
              <p className="expect-step-desc">Our team responds as soon as possible to discuss your requirements.</p>
            </div>
          </div>
          <div className="expect-step">
            <div className="expect-step-number">3</div>
            <div>
              <p className="expect-step-title">We agree supply terms</p>
              <p className="expect-step-desc">We'll confirm pricing, availability, and how the supply relationship works.</p>
            </div>
          </div>
          <div className="expect-step">
            <div className="expect-step-number">4</div>
            <div>
              <p className="expect-step-title">Start ordering</p>
              <p className="expect-step-desc">Your account is set up and you can start placing orders straight away.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
