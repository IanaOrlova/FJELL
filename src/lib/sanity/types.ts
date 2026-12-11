// Sanity data types — match the projections in queries.ts.
// All fields are optional: a section doesn't break if the client left something empty.

export interface SanityImageData {
  alt?: string;
  asset?: {
    _id: string;
    url: string;
    metadata?: { dimensions?: { width: number; height: number; aspectRatio: number }; lqip?: string };
  };
  hotspot?: { x: number; y: number; width: number; height: number };
  crop?: { top: number; bottom: number; left: number; right: number };
}

export interface ButtonData {
  text?: string;
  href?: string;
}

export interface NavItemData {
  label?: string;
  href?: string;
}

export interface MapPointData {
  title?: string;
  line1?: string;
  line2?: string;
}

export interface HeroData {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  noteLeft?: string;
  noteRight?: string;
  primaryButton?: ButtonData;
  secondaryButton?: ButtonData;
  image?: SanityImageData;
}

export interface AboutData {
  titleLine1?: string;
  titleLine2?: string;
  lead?: string;
  /** Paragraphs separated by an empty line */
  text?: string;
  imageMain?: SanityImageData;
  imageSmall?: SanityImageData;
  imageTop?: SanityImageData;
}

export interface StatData {
  value?: string;
  label?: string;
}

export interface NumbersData {
  title?: string;
  text?: string;
  stats?: StatData[];
  image?: SanityImageData;
}

export interface AudienceCardData {
  title?: string;
  text?: string;
  image?: SanityImageData;
}

export interface AudienceData {
  titleLine1?: string;
  titleLine2?: string;
  titleLine3?: string;
  lead?: string;
  text?: string;
  cards?: AudienceCardData[];
  background?: SanityImageData;
}

export interface SlavskoData {
  titleLine1?: string;
  titleLine2?: string;
  lead?: string;
  text?: string;
  features?: string[];
  background?: SanityImageData;
  imageMain?: SanityImageData;
  imageSecondary?: SanityImageData;
  pointSkole?: MapPointData;
  pointTustan?: MapPointData;
  pointStation?: MapPointData;
  pointPylypets?: MapPointData;
  pointShypit?: MapPointData;
  pointBorzhava?: MapPointData;
}

/** Section color themes = modes of the Figma "Color" collection (tokens/theme.css) */
export type SectionTheme = 'default' | 'light' | 'dark';

export interface ArchitectureData {
  /** Section color theme (sanity themeField); empty / "default" = as in the design */
  theme?: SectionTheme;
  titleLine1?: string;
  titleLine2?: string;
  titleLine3?: string;
  lead?: string;
  text?: string;
  features?: string[];
  slides?: SanityImageData[];
}

export interface UnitSpecData {
  label?: string;
  value?: string;
}

export interface UnitCardData {
  title?: string;
  image?: SanityImageData;
  specs?: UnitSpecData[];
  button?: ButtonData;
}

export interface UnitsData {
  /** Section color theme (sanity themeField); empty / "default" = as in the design */
  theme?: SectionTheme;
  titleLine1?: string;
  titleLine2?: string;
  lead?: string;
  text?: string;
  cards?: UnitCardData[];
}

export interface SeasonCardData {
  title?: string;
  text?: string;
  image?: SanityImageData;
}

export interface SeasonsData {
  /** Section color theme (sanity themeField); empty / "default" = as in the design */
  theme?: SectionTheme;
  titleLine1?: string;
  titleLine2?: string;
  lead?: string;
  text?: string;
  cards?: SeasonCardData[];
}

export interface WellnessData {
  titleLine1?: string;
  titleLine2?: string;
  titleLine3?: string;
  lead?: string;
  text?: string;
  features?: string[];
  background?: SanityImageData;
}

export interface TerritoryData {
  titleLine1?: string;
  titleLine2?: string;
  titleLine3?: string;
  titleLine4?: string;
  titleLine5?: string;
  lead?: string;
  text?: string;
}

export interface InvestmentData {
  investTitleLine1?: string;
  investTitleLine2?: string;
  investTitleLine3?: string;
  investLead?: string;
  investText?: string;
  benefits?: string[];
  managementTitleLine1?: string;
  managementTitleLine2?: string;
  managementTitleLine3?: string;
  managementLead?: string;
  managementText?: string;
  developerTitle?: string;
  developerLead?: string;
  developerText?: string;
  background?: SanityImageData;
}

/** One construction stage: ring percentage, date, name */
export interface ConstructionStageData {
  percent?: number;
  date?: string;
  title?: string;
}

export interface ConstructionData {
  /** Section color theme (sanity themeField); empty / "default" = as in the design */
  theme?: SectionTheme;
  title?: string;
  stages?: ConstructionStageData[];
}

/** One FAQ accordion item */
export interface FaqItemData {
  question?: string;
  answer?: string;
}

export interface FaqData {
  /** Section color theme (sanity themeField); empty / "default" = as in the design */
  theme?: SectionTheme;
  title?: string;
  subtitle?: string;
  items?: FaqItemData[];
}

/** Lead form texts (blocks/LeadForm) */
export interface LeadFormData {
  namePlaceholder?: string;
  phonePlaceholder?: string;
  emailPlaceholder?: string;
  commentPlaceholder?: string;
  formatLabel?: string;
  formatOptions?: string[];
  submitText?: string;
  /** Personal data consent note under the button */
  consentText?: string;
  waitingText?: string;
  errorName?: string;
  errorPhone?: string;
  errorEmailEmpty?: string;
  errorEmail?: string;
  successTitle?: string;
  successText?: string;
  failText?: string;
}

export interface CtaData extends LeadFormData {
  /** Section color theme (sanity themeField); empty / "default" = as in the design */
  theme?: SectionTheme;
  title?: string;
  text?: string;
  image?: SanityImageData;
}

export interface SeoData {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: SanityImageData;
  noindex?: boolean;
}

export interface HomePageData {
  hero?: HeroData;
  about?: AboutData;
  numbers?: NumbersData;
  audience?: AudienceData;
  slavsko?: SlavskoData;
  architecture?: ArchitectureData;
  units?: UnitsData;
  seasons?: SeasonsData;
  wellness?: WellnessData;
  territory?: TerritoryData;
  investment?: InvestmentData;
  construction?: ConstructionData;
  faq?: FaqData;
  cta?: CtaData;
  seo?: SeoData;
}

export interface SettingsData {
  nav?: NavItemData[];
  menuButton?: ButtonData;
  address?: string;
  phone?: string;
  email?: string;
  footerNav?: NavItemData[];
  facebook?: string;
  instagram?: string;
  youtube?: string;
  siteTitle?: string;
  metaDescription?: string;
  ogImage?: SanityImageData;
  /** Home page hero photo: the share image when no social image is set */
  heroImage?: SanityImageData;
  requestPopup?: { title?: string; text?: string };
  notFound?: { title?: string; text?: string; buttonText?: string };
  /** Form texts for the popup: taken from the home page CTA form */
  leadForm?: LeadFormData;
}
