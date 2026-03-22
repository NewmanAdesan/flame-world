import { ContactHero } from '../components/contact/ContactHero';
import { ContactMain } from '../components/contact/ContactMain';
import { WhatToExpect } from '../components/contact/WhatToExpect';

export const Contact: React.FC = () => (
  <>
    <title>Contact Us | FLAME WORLD LIMITED</title>
    <meta name="description" content="Get in touch with FLAME WORLD LIMITED to open a trade account, request pricing, or discuss your Wholesale Convenience Store supply needs." />
    <ContactHero />
    <ContactMain />
    <WhatToExpect />
  </>
);
