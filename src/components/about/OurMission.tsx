import { useFadeUp } from '../../hooks/useFadeUp';

export const OurMission: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="our-mission">
      <div className="mission-inner">
        <span className="mission-eyebrow fade-up">Our Mission</span>
        <h2 className="mission-headline fade-up">
          A Trusted Partner for<br />
          <span>Independent Retailers Across the UK</span>
        </h2>

        <div className="mission-statement fade-up">
          <p className="mission-statement-text">
            To become a trusted wholesale partner for independent retailers
            across the UK by delivering consistent supply, responsive service,
            and strong value.
          </p>
        </div>

        <div className="mission-three fade-up">
          <div className="mission-pillar">
            <div className="mission-pillar-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1.5L2.5 4v5c0 3.5 2.2 6 5.5 7 3.3-1 5.5-3.5 5.5-7V4L8 1.5Z"
                  stroke="#f97316" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M5.5 8l2 2 3.5-3.5" stroke="#f97316" strokeWidth="1.4"
                  strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="mission-pillar-title">Consistent Supply</p>
              <p className="mission-pillar-desc">Products available when you need them, not just when it suits us.</p>
            </div>
          </div>
          <div className="mission-pillar">
            <div className="mission-pillar-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 8h12M8 2v12" stroke="#f97316" strokeWidth="1.6"
                  strokeLinecap="round" />
                <circle cx="8" cy="8" r="5.5" stroke="#f97316" strokeWidth="1.4" />
              </svg>
            </div>
            <div>
              <p className="mission-pillar-title">Responsive Service</p>
              <p className="mission-pillar-desc">When you get in touch, we respond — quickly and helpfully.</p>
            </div>
          </div>
          <div className="mission-pillar">
            <div className="mission-pillar-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8.5l2.5 2.5 7.5-7" stroke="#f97316" strokeWidth="1.6"
                  strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="mission-pillar-title">Strong Value</p>
              <p className="mission-pillar-desc">Competitive wholesale pricing that helps your margins, not ours.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
