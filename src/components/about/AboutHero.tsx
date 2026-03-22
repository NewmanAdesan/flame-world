import { useFadeUp } from '../../hooks/useFadeUp';

export const AboutHero: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="about-hero">
      <div className="about-hero-inner">
        <div className="hero-badge fade-up">
          <div className="hero-badge-dot" />
          <span className="hero-badge-text">About Us</span>
        </div>

        <h1 className="about-hero-headline fade-up">
          A Family Business<br/>
          Built on <span>Reliable Supply</span>
        </h1>

        <p className="about-hero-subline fade-up">
          FLAME WORLD LIMITED is a UK wholesale supplier supporting independent
          retailers with dependable access to fast-moving consumer goods —
          and the kind of service that only a family business provides.
        </p>

        <div className="goal-pills fade-up">
          <div className="goal-pill">
            <div className="goal-pill-dot" />
            <span className="goal-pill-text">Dependable supply</span>
          </div>
          <div className="goal-pill">
            <div className="goal-pill-dot" />
            <span className="goal-pill-text">Friendly service</span>
          </div>
          <div className="goal-pill">
            <div className="goal-pill-dot" />
            <span className="goal-pill-text">Competitive pricing</span>
          </div>
        </div>

        <div className="family-badge fade-up">
          <div className="family-badge-icon">🤝</div>
          <div>
            <div className="family-badge-text">Family-run business</div>
            <div className="family-badge-sub">Relationships, reliability, long-term partnership</div>
          </div>
        </div>
      </div>
    </section>
  );
};
