// Default photos (from the Figma design): shown if no photo is uploaded in Sanity.
// Optimized by astro:assets (avif + webp, srcset). Prepared per the figma-images rules: x2 of the layer, no larger than the original.
import cta from '../assets/images/defaults/cta.jpg';
import hero from '../assets/images/defaults/hero.jpg';
import slavskoBackground from '../assets/images/defaults/slavsko-bg.jpg';
import slavskoSecondary from '../assets/images/defaults/slavsko-forest.jpg';
import slavskoMain from '../assets/images/defaults/slavsko-resort.jpg';
import { defaultAlts } from './defaults';

export const defaultImages = {
  hero: { src: hero, alt: defaultAlts.hero },
  slavskoBackground: { src: slavskoBackground, alt: defaultAlts.slavskoBackground },
  slavskoMain: { src: slavskoMain, alt: defaultAlts.slavskoMain },
  slavskoSecondary: { src: slavskoSecondary, alt: defaultAlts.slavskoSecondary },
  cta: { src: cta, alt: defaultAlts.cta },
};

export type DefaultImage = (typeof defaultImages)[keyof typeof defaultImages];
