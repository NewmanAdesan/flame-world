import { useFadeUp } from '../../hooks/useFadeUp';

export const WhatWeSupply: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="what-supply section-pad">
      <div className="section-inner">
        <span className="section-eyebrow fade-up">What We Supply</span>
        <h2 className="section-headline fade-up">
          Products That <span>Sell Every Day</span>
        </h2>
        <p className="section-subline fade-up">
          Every category in our range was chosen for one reason —
          customers buy it regularly. No dead stock. No guesswork.
        </p>
        <div className="products-grid">
          <div className="product-card fade-up">
            <div className="product-card-icon">🍬</div>
            <div className="product-card-body">
              <h3 className="product-card-title">Confectionery</h3>
              <p className="product-card-desc">Popular sweets and impulse-purchase favourites ideal for checkout displays.</p>
            </div>
          </div>
          <div className="product-card fade-up">
            <div className="product-card-icon">⚡</div>
            <div className="product-card-body">
              <h3 className="product-card-title">Energy Drinks</h3>
              <p className="product-card-desc">High-demand beverages that remain strong sellers in convenience retail.</p>
            </div>
          </div>
          <div className="product-card fade-up">
            <div className="product-card-icon">🥤</div>
            <div className="product-card-body">
              <h3 className="product-card-title">Soft Drinks</h3>
              <p className="product-card-desc">Popular lines customers expect on every convenience store shelf.</p>
            </div>
          </div>
          <div className="product-card fade-up">
            <div className="product-card-icon">🧴</div>
            <div className="product-card-body">
              <h3 className="product-card-title">Personal Care</h3>
              <p className="product-card-desc">Essential toiletries and hygiene products in consistent demand.</p>
            </div>
          </div>
          <div className="product-card fade-up">
            <div className="product-card-icon">🔌</div>
            <div className="product-card-body">
              <h3 className="product-card-title">Mobile Accessories</h3>
              <p className="product-card-desc">Chargers and phone accessories — reliable add-on sales for any counter.</p>
            </div>
          </div>
          <div className="product-card fade-up">
            <div className="product-card-icon">📦</div>
            <div className="product-card-body">
              <h3 className="product-card-title">Everyday Essentials</h3>
              <p className="product-card-desc">Fast-moving consumer goods that keep shelves productive and customers returning.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
