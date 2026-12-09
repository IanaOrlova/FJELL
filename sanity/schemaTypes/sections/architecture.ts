import { defineArrayMember, defineField, defineType } from 'sanity';
import { imageField } from '../helpers';

/** "Architecture that doesn't compete with nature" section: texts, a list and a photo slider */
export const architecture = defineType({
  name: 'architecture',
  title: 'Архітектура',
  type: 'object',
  groups: [
    { name: 'content', title: 'Тексти', default: true },
    { name: 'media', title: 'Слайдер' },
  ],
  fields: [
    defineField({
      name: 'titleLine1',
      title: 'Заголовок — перший рядок',
      description: 'Кожен рядок має свій відступ, як у макеті. До 20 символів.',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.max(25),
    }),
    defineField({
      name: 'titleLine2',
      title: 'Заголовок — другий рядок',
      description: 'До 20 символів.',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.max(25),
    }),
    defineField({
      name: 'titleLine3',
      title: 'Заголовок — третій рядок',
      description: 'До 20 символів.',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.max(25),
    }),
    defineField({
      name: 'lead',
      title: 'Ключова думка',
      description: 'Одне речення великим шрифтом під заголовком. До 100 символів.',
      type: 'text',
      rows: 2,
      group: 'content',
      validation: (rule) => rule.max(120),
    }),
    defineField({
      name: 'text',
      title: 'Опис',
      description: 'Абзац під ключовою думкою. До 250 символів.',
      type: 'text',
      rows: 4,
      group: 'content',
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: 'features',
      title: 'Список',
      description: 'Короткі пункти з крапкою. До 8 пунктів, кожен до 35 символів.',
      type: 'array',
      of: [defineArrayMember({ type: 'string', validation: (rule) => rule.max(40) })],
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
      validation: (rule) => rule.max(10),
    }),
  ],
  preview: {
    select: { title: 'titleLine1', media: 'slides.0' },
    prepare: ({ title, media }) => ({ title: title || 'Архітектура', subtitle: 'Секція', media }),
  },
});
