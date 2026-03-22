import { useFadeUp } from '../../hooks/useFadeUp';
import { productCategories } from '../../data/products';

export const ProductCategories: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="categories section-pad">
      <div className="section-inner">
        <span className="section-eyebrow fade-up">Our Range</span>
        <h2 className="section-headline fade-up">Six Categories. <span>All Fast-Moving.</span></h2>
        <p className="section-subline fade-up">
          Every product we stock was chosen for one reason — it sells.
          No dead stock. No experimental lines. Just what your customers come in for.
        </p>
        <div className="categories-grid fade-up">
          {productCategories.map((cat, i) => (
            <div key={i} className="category-block">
              <div className="category-header">
                <div className="category-emoji">{cat.emoji}</div>
                <h3 className="category-title">{cat.title}</h3>
              </div>
              <div className="category-body">
                <p className="category-desc">{cat.desc}</p>
                <div className="category-selling-points">
                  {cat.points.map((p, j) => (
                    <div key={j} className="selling-point">
                      <div className="selling-point-dot" />
                      <span className="selling-point-text">{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
