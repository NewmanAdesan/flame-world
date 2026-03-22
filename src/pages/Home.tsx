import { HomeHero } from '../components/home/HomeHero';
import { WhoWeSupply } from '../components/home/WhoWeSupply';
import { WhatWeSupply } from '../components/home/WhatWeSupply';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { HomeCTA } from '../components/home/HomeCTA';

export const Home: React.FC = () => (
  <>
    <title>Reliable Wholesale Supply for UK Convenience Stores | FLAME WORLD LIMITED</title>
    <meta name="description" content="FLAME WORLD LIMITED is a trusted family-run wholesaler supplying confectionery, drinks, personal care items, and everyday retail essentials to independent shops across the UK." />
    <HomeHero />
    <WhoWeSupply />
    <WhatWeSupply />
    <WhyChooseUs />
    <HomeCTA />
  </>
);
