// GROQ queries: select only the needed fields
import { sanityClient } from 'sanity:client';
import type { HomePageData, SettingsData } from './types';

/** Image projection: asset with dimensions and lqip, hotspot and crop */
const image = /* groq */ `{
  alt,
  hotspot,
  crop,
  asset->{ _id, url, metadata { dimensions, lqip } }
}`;

const homePageQuery = /* groq */ `*[_id == "homePage"][0]{
  hero{ ..., image${image} },
  about{ ..., imageMain${image}, imageSmall${image}, imageTop${image} },
  numbers{ ..., image${image} },
  audience{ ..., background${image}, cards[]{ ..., image${image} } },
  slavsko{ ..., background${image}, imageMain${image}, imageSecondary${image} },
  architecture{ ..., slides[]${image} },
  units{ ..., cards[]{ ..., image${image} } },
  seasons{ ..., cards[]{ ..., image${image} } },
  wellness{ ..., background${image} },
  territory,
  investment{ ..., background${image} },
  construction,
  faq,
  cta{ ..., image${image} },
  seo{ ..., ogImage${image} }
}`;

const settingsQuery = /* groq */ `*[_id == "settings"][0]{
  nav[]{ label, href },
  menuButton,
  address,
  phone,
  email,
  footerNav[]{ label, href },
  facebook,
  instagram,
  youtube,
  siteTitle,
  metaDescription,
  ogImage${image},
  "heroImage": *[_id == "homePage"][0].hero.image${image},
  requestPopup,
  notFound,
  "leadForm": *[_id == "homePage"][0].cta{
    namePlaceholder, phonePlaceholder, emailPlaceholder, commentPlaceholder, formatLabel, formatOptions,
    submitText, consentText, waitingText, errorName, errorPhone, errorEmailEmpty, errorEmail, successTitle, successText, failText
  }
}`;

export async function getHomePage(): Promise<HomePageData> {
  return (await sanityClient.fetch<HomePageData | null>(homePageQuery)) ?? {};
}

// The page and BaseLayout both need the settings: the build fetches them once and shares the result.
// In dev every request reads Sanity again, so edits in Studio show up on reload.
let settingsRequest: Promise<SettingsData> | undefined;

export function getSettings(): Promise<SettingsData> {
  if (import.meta.env.DEV) return fetchSettings();
  settingsRequest ??= fetchSettings();
  return settingsRequest;
}

async function fetchSettings(): Promise<SettingsData> {
  return (await sanityClient.fetch<SettingsData | null>(settingsQuery)) ?? {};
}
