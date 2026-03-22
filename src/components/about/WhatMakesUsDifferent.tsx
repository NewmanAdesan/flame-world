import { useFadeUp } from '../../hooks/useFadeUp';
import { challenges } from '../../data/challenges';

export const WhatMakesUsDifferent: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="different section-pad">
      <div className="section-inner">
        <span className="section-eyebrow fade-up">What Makes Us Different</span>
        <h2 className="section-headline fade-up">
          We Understand the<br/>
          <span>Challenges You Face</span>
        </h2>
        <p className="section-subline fade-up">
          Independent retailers face real pressures every day.
          We built our service around solving them — practically, not just in theory.
        </p>

        <div className="different-grid">
          <div className="challenges-grid fade-up">
            {challenges.map((c, i) => (
              <div key={i} className="challenge-card">
                <span className="challenge-number">0{i + 1}</span>
                <div className="challenge-content">
                  <p className="challenge-title">{c.title}</p>
                  <p className="challenge-desc">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="response-panel fade-up">
            <span className="response-panel-eyebrow">How we respond</span>
            <p className="response-panel-title">
              Practical supply support — built around your business
            </p>
            <p className="response-panel-text">
              We work closely with each customer to understand their
              specific needs. Not a one-size-fits-all catalogue —
              a supply relationship that actually fits how you operate.
            </p>
            <div className="response-items">
              <div className="response-item">
                <div className="response-item-dot" />
                <span className="response-item-text">Stock you can count on being available</span>
              </div>
              <div className="response-item">
                <div className="response-item-dot" />
                <span className="response-item-text">Pricing that protects your margins</span>
              </div>
              <div className="response-item">
                <div className="response-item-dot" />
                <span className="response-item-text">A supplier you can actually reach</span>
              </div>
              <div className="response-item">
                <div className="response-item-dot" />
                <span className="response-item-text">Fast response when demand changes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
