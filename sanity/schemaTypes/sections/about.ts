import { defineField, defineType } from 'sanity';
import { imageField } from '../helpers';

/** "A new-format mountain resort" section: two-line title, texts and a photo collage */
export const about = defineType({
  name: 'about',
  title: 'Про проєкт',
  type: 'object',
  groups: [
    { name: 'content', title: 'Тексти', default: true },
    { name: 'media', title: 'Фото' },
  ],
  fields: [
    defineField({
      name: 'titleLine1',
      title: 'Заголовок — перший рядок',
      description: 'Наприклад, «Гірський резорт». До 25 символів.',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.max(30),
    }),
    defineField({
      name: 'titleLine2',
      title: 'Заголовок — другий рядок',
      description: 'Показується зі зсувом праворуч, як у макеті. До 25 символів.',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.max(30),
    }),
    defineField({
      name: 'lead',
      title: 'Ключова думка',
      description: 'Одне речення великим шрифтом під заголовком. До 90 символів.',
      type: 'text',
      rows: 2,
      group: 'content',
      validation: (rule) => rule.max(110),
    }),
    defineField({
      name: 'text',
      title: 'Опис',
      description:
        'Текст дрібнішим шрифтом. Абзаци розділяйте порожнім рядком. До 400 символів. На телефоні останній абзац обтікає фото, тому краще, щоб він був коротким.',
      type: 'text',
      rows: 6,
      group: 'content',
      validation: (rule) => rule.max(450),
    }),
    imageField({
      name: 'imageSmall',
      title: 'Фото ліворуч (вертикальне)',
      description: 'Показується на всіх екранах. Вертикальне фото, від 450 px завширшки.',
      group: 'media',
    }),
    imageField({
      name: 'imageMain',
      title: 'Велике фото',
      description: 'Під фото ліворуч, лише на комп’ютері. Майже квадратне фото, від 750 px завширшки.',
      group: 'media',
    }),
    imageField({
      name: 'imageTop',
      title: 'Фото праворуч угорі',
      description: 'Лише на комп’ютері. Вертикальне фото, від 500 px завширшки.',
      group: 'media',
    }),
  ],
  preview: {
    select: { title: 'titleLine1', media: 'imageSmall' },
    prepare: ({ title, media }) => ({ title: title || 'Про проєкт', subtitle: 'Секція', media }),
  },
});
