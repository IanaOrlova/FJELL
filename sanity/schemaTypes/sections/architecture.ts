import { defineArrayMember, defineField, defineType } from 'sanity';
import { imageField, themeField } from '../helpers';

/** "Architecture that doesn't compete with nature" section: texts, a list and a photo slider */
export const architecture = defineType({
  name: 'architecture',
  title: 'Архітектура',
  type: 'object',
  groups: [
    { name: 'content', title: 'Тексти', default: true },
    { name: 'media', title: 'Слайдер' },
    { name: 'settings', title: 'Налаштування' },
  ],
  fields: [
    defineField({
      name: 'titleLine1',
      title: 'Заголовок — перший рядок',
      description: 'Кожен рядок має свій відступ, як у макеті. Бажано до 20 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'titleLine2',
      title: 'Заголовок — другий рядок',
      description: 'Бажано до 20 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'titleLine3',
      title: 'Заголовок — третій рядок',
      description: 'Бажано до 20 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'lead',
      title: 'Ключова думка',
      description: 'Одне речення великим шрифтом під заголовком. Бажано до 100 символів.',
      type: 'text',
      rows: 2,
      group: 'content',
    }),
    defineField({
      name: 'text',
      title: 'Опис',
      description: 'Абзац під ключовою думкою. Бажано до 250 символів.',
      type: 'text',
      rows: 4,
      group: 'content',
    }),
    defineField({
      name: 'features',
      title: 'Список',
      description: 'Короткі пункти з крапкою. До 8 пунктів, кожен бажано до 35 символів.',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      group: 'content',
      validation: (rule) => rule.max(8),
    }),
    defineField({
      name: 'slides',
      title: 'Фото слайдера',
      description:
        'Слайди гортаються по колу стрілками (на телефоні — свайпом). На комп’ютері фото квадратне, на телефоні — вертикальне: позначте точку фокуса. Від 1600 px завширшки.',
      type: 'array',
      group: 'media',
      of: [
        defineArrayMember({
          ...imageField({ name: 'slide', title: 'Слайд', description: 'Фото архітектури комплексу.' }),
        }),
      ],
    }),
    themeField('settings'),
  ],
  preview: {
    select: { title: 'titleLine1', media: 'slides.0' },
    prepare: ({ title, media }) => ({ title: title || 'Архітектура', subtitle: 'Секція', media }),
  },
});
