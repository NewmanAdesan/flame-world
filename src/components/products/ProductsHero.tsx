import { useFadeUp } from '../../hooks/useFadeUp';

export const ProductsHero: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="products-hero">
      <div className="products-hero-inner">
        <div className="hero-badge fade-up">
          <div className="hero-badge-dot" />
          <span className="hero-badge-text">Products &amp; Supply</span>
        </div>
        <h1 className="products-hero-headline fade-up">
          Products That Keep<br />
          Your Shelves <span>Moving</span>
        </h1>
        <p className="products-hero-subline fade-up">
          A carefully selected range of fast-selling retail essentials —
          chosen because customers buy them regularly, not because
          they look good in a catalogue.
        </p>
        <div className="category-pills fade-up">
          <div className="category-pill"><span className="category-pill-emoji">🍬</span><span className="category-pill-text">Confectionery</span></div>
          <div className="category-pill"><span className="category-pill-emoji">⚡</span><span className="category-pill-text">Energy Drinks</span></div>
          <div className="category-pill"><span className="category-pill-emoji">🥤</span><span className="category-pill-text">Soft Drinks</span></div>
          <div className="category-pill"><span className="category-pill-emoji">🧴</span><span className="category-pill-text">Personal Care</span></div>
          <div className="category-pill"><span className="category-pill-emoji">🔌</span><span className="category-pill-text">Mobile Accessories</span></div>
          <div className="category-pill"><span className="category-pill-emoji">📦</span><span className="category-pill-text">Everyday Essentials</span></div>
        </div>
      </div>
    </section>
  );
};
