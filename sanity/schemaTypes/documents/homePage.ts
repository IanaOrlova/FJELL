import { defineField, defineType } from 'sanity';

/** Home page (a single document). The section order is fixed by the design */
export const homePage = defineType({
  name: 'homePage',
  title: 'Головна сторінка',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Перший екран', default: true },
    { name: 'about', title: 'Про проєкт' },
    { name: 'numbers', title: 'Цифри' },
    { name: 'audience', title: 'Для кого' },
    { name: 'slavsko', title: 'Локація' },
    { name: 'architecture', title: 'Архітектура' },
    { name: 'units', title: 'Формати' },
    { name: 'seasons', title: 'Сезони' },
    { name: 'wellness', title: 'Wellness' },
    { name: 'territory', title: 'Територія' },
    { name: 'investment', title: 'Інвестиції' },
    { name: 'construction', title: 'Хід будівництва' },
    { name: 'cta', title: 'Форма заявки' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'hero', title: 'Перший екран', type: 'hero', group: 'hero' }),
    defineField({ name: 'about', title: 'Про проєкт', type: 'about', group: 'about' }),
    defineField({ name: 'numbers', title: 'Цифри', type: 'numbers', group: 'numbers' }),
    defineField({ name: 'audience', title: 'Для кого', type: 'audience', group: 'audience' }),
    defineField({ name: 'slavsko', title: 'Локація (Славсько)', type: 'slavsko', group: 'slavsko' }),
    defineField({ name: 'architecture', title: 'Архітектура', type: 'architecture', group: 'architecture' }),
    defineField({ name: 'units', title: 'Формати (юніти)', type: 'units', group: 'units' }),
    defineField({ name: 'seasons', title: 'Сезони', type: 'seasons', group: 'seasons' }),
    defineField({ name: 'wellness', title: 'Wellness', type: 'wellness', group: 'wellness' }),
    defineField({ name: 'territory', title: 'Територія', type: 'territory', group: 'territory' }),
    defineField({
      name: 'investment',
      title: 'Інвестиції та девелопер',
      type: 'investment',
      group: 'investment',
    }),
    defineField({ name: 'construction', title: 'Хід будівництва', type: 'construction', group: 'construction' }),
    defineField({ name: 'cta', title: 'Форма заявки', type: 'cta', group: 'cta' }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
  ],
  preview: {
    prepare: () => ({ title: 'Головна сторінка' }),
  },
});
