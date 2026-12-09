// Default photos (from the Figma design): shown if no photo is uploaded in Sanity.
// Optimized by astro:assets (avif + webp, srcset). Prepared per the figma-images rules: x2 of the layer, no larger than the original.
import aboutCouple from '../assets/images/defaults/about-couple.jpg';
import aboutInterior from '../assets/images/defaults/about-interior.jpg';
import aboutPool from '../assets/images/defaults/about-pool.jpg';
import architecture1 from '../assets/images/defaults/architecture-1.jpg';
import architecture2 from '../assets/images/defaults/architecture-2.jpg';
import audienceBg from '../assets/images/defaults/audience-bg.jpg';
import audienceCouple from '../assets/images/defaults/audience-couple.jpg';
import audienceFamily from '../assets/images/defaults/audience-family.jpg';
import audienceInvest from '../assets/images/defaults/audience-invest.jpg';
import audienceWeekend from '../assets/images/defaults/audience-weekend.jpg';
import audienceWellness from '../assets/images/defaults/audience-wellness.jpg';
import audienceWork from '../assets/images/defaults/audience-work.jpg';
import cta from '../assets/images/defaults/cta.jpg';
import hero from '../assets/images/defaults/hero.jpg';
import slavskoBackground from '../assets/images/defaults/slavsko-bg.jpg';
import slavskoSecondary from '../assets/images/defaults/slavsko-forest.jpg';
import numbersResort from '../assets/images/defaults/numbers-resort.jpg';
import slavskoMain from '../assets/images/defaults/slavsko-resort.jpg';
import unitsApartment from '../assets/images/defaults/units-apartment.jpg';
import unitsCottage from '../assets/images/defaults/units-cottage.jpg';
import unitsStudio from '../assets/images/defaults/units-studio.jpg';
import { defaultAlts } from './defaults';

export const defaultImages = {
  hero: { src: hero, alt: defaultAlts.hero },
  slavskoBackground: { src: slavskoBackground, alt: defaultAlts.slavskoBackground },
  slavskoMain: { src: slavskoMain, alt: defaultAlts.slavskoMain },
  slavskoSecondary: { src: slavskoSecondary, alt: defaultAlts.slavskoSecondary },
  cta: { src: cta, alt: defaultAlts.cta },
  aboutMain: { src: aboutInterior, alt: defaultAlts.aboutMain },
  aboutSmall: { src: aboutCouple, alt: defaultAlts.aboutSmall },
  aboutTop: { src: aboutPool, alt: defaultAlts.aboutTop },
  numbers: { src: numbersResort, alt: defaultAlts.numbers },
  audienceBackground: { src: audienceBg, alt: defaultAlts.audienceBackground },
};

/** Architecture slides, in order */
export const defaultArchitectureImages = [architecture1, architecture2].map((src, i) => ({
  src,
  alt: defaultAlts.architectureSlides[i],
}));

/** Unit cards, in the order of defaultUnits.cards */
export const defaultUnitImages = [unitsStudio, unitsApartment, unitsCottage].map((src, i) => ({
  src,
  alt: defaultAlts.unitCards[i],
}));

/** Audience cards, in the order of defaultAudience.cards */
export const defaultAudienceImages = [audienceWeekend, audienceCouple, audienceWellness, audienceInvest, audienceWork, audienceFamily].map(
  (src, i) => ({ src, alt: defaultAlts.audienceCards[i] }),
);

export type DefaultImage = (typeof defaultImages)[keyof typeof defaultImages];
