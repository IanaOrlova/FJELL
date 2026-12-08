import { defineField, defineType } from 'sanity';
import { imageField } from '../helpers';

/** Перший екран головної сторінки */
export const hero = defineType({
  name: 'hero',
  title: 'Перший екран',
  type: 'object',
  groups: [
    { name: 'content', title: 'Тексти', default: true },
    { name: 'buttons', title: 'Кнопки' },
    { name: 'media', title: 'Фото' },
  ],
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Надзаголовок',
      description: 'Короткий рядок над заголовком, показується у квадратних дужках [ … ]. До 40 символів.',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: 'title',
      title: 'Заголовок',
      description: 'Головний заголовок сайту (H1) — найважливіший текст для Google. До 70 символів.',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'subtitle',
      title: 'Підзаголовок',
      description: 'Одне-два речення під заголовком. До 120 символів.',
      type: 'text',
      rows: 2,
      group: 'content',
      validation: (rule) => rule.max(140),
    }),
    defineField({
      name: 'noteLeft',
      title: 'Текст унизу ліворуч',
      description: 'Коротка думка в лівому нижньому куті екрана (на телефоні — під кнопками). До 90 символів.',
      type: 'text',
      rows: 2,
      group: 'content',
      validation: (rule) => rule.max(100),
    }),
    defineField({
      name: 'noteRight',
      title: 'Текст унизу праворуч',
      description: 'Коротка думка в правому нижньому куті екрана (на телефоні — під кнопками). До 90 символів.',
      type: 'text',
      rows: 2,
      group: 'content',
      validation: (rule) => rule.max(100),
    }),
    defineField({
      name: 'primaryButton',
      title: 'Головна кнопка (бордова)',
      type: 'button',
      group: 'buttons',
    }),
    defineField({
      name: 'secondaryButton',
      title: 'Друга кнопка (з обведенням)',
      type: 'button',
      group: 'buttons',
    }),
    imageField({
      name: 'image',
      title: 'Фонове фото',
      description:
        'Фото на весь перший екран, від 2560 px завширшки. Поверх фото — легке затемнення, щоб текст читався. Позначте точку фокуса: вона залишиться в кадрі на телефоні.',
      group: 'media',
      required: true,
    }),
  ],
  preview: {
    select: { title: 'title', media: 'image' },
    prepare: ({ title, media }) => ({ title: title || 'Перший екран', subtitle: 'Секція', media }),
  },
});
