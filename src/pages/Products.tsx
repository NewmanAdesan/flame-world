import { ProductsHero } from '../components/products/ProductsHero';
import { ProductCategories } from '../components/products/ProductCategories';
import { WhyOurRange } from '../components/products/WhyOurRange';
import { TradeSupport } from '../components/products/TradeSupport';

export const Products: React.FC = () => (
  <>
    <title>Wholesale Product Range | Confectionery & Drinks | FLAME WORLD LIMITED</title>
    <meta name="description" content="Explore FLAME WORLD LIMITED's range of fast-moving products including wholesale confectionery, energy drinks, soft drinks, and everyday essentials for convenience stores." />
    <ProductsHero />
    <ProductCategories />
    <WhyOurRange />
    <TradeSupport />
  </>
);
