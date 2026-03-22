import { AboutHero } from '../components/about/AboutHero';
import { WhatMakesUsDifferent } from '../components/about/WhatMakesUsDifferent';
import { OurApproach } from '../components/about/OurApproach';
import { OurMission } from '../components/about/OurMission';
import { AboutCTA } from '../components/about/AboutCTA';

export const About: React.FC = () => (
  <>
    <title>About FLAME WORLD LIMITED | UK Convenience Wholesale Supplier</title>
    <meta name="description" content="Learn about FLAME WORLD LIMITED, a family-run UK wholesaler built on dependable supply, reliable stock, and genuine service for independent retailers." />
    <AboutHero />
    <WhatMakesUsDifferent />
    <OurApproach />
    <OurMission />
    <AboutCTA />
  </>
);
