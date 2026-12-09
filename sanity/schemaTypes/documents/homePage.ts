import { defineField, defineType } from 'sanity';

/** Home page (a single document). The section order is fixed by the design */
export const homePage = defineType({
  name: 'homePage',
  title: 'Головна сторінка',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Перший екран', default: true },
    { name: 'slavsko', title: 'Локація' },
    { name: 'cta', title: 'Форма заявки' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'hero', title: 'Перший екран', type: 'hero', group: 'hero' }),
    defineField({ name: 'slavsko', title: 'Локація (Славсько)', type: 'slavsko', group: 'slavsko' }),
    defineField({ name: 'cta', title: 'Форма заявки', type: 'cta', group: 'cta' }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
  ],
  preview: {
    prepare: () => ({ title: 'Головна сторінка' }),
  },
});
