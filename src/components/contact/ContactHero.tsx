import { useFadeUp } from '../../hooks/useFadeUp';

export const ContactHero: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="contact-hero">
      <div className="contact-hero-inner">
        <div className="hero-badge fade-up">
          <div className="hero-badge-dot" />
          <span className="hero-badge-text">Get In Touch</span>
        </div>
        <h1 className="contact-hero-headline fade-up">
          Let's Talk <span>Wholesale Supply</span>
        </h1>
        <p className="contact-hero-subline fade-up">
          Whether you want to open a trade account, ask about our product
          range, or simply find out if we're the right fit — we're ready
          to hear from you.
        </p>
      </div>
    </section>
  );
};
