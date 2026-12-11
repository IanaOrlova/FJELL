import { defineArrayMember, defineField, defineType } from 'sanity';
import { imageField } from '../helpers';

/** "FJELL in numbers" section: title, a list of key figures and a photo */
export const numbers = defineType({
  name: 'numbers',
  title: 'Цифри',
  type: 'object',
  groups: [
    { name: 'content', title: 'Тексти', default: true },
    { name: 'media', title: 'Фото' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Заголовок',
      description: 'Наприклад, «FJELL у цифрах». Бажано до 30 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'text',
      title: 'Підпис під заголовком',
      description: 'Одне коротке речення. Бажано до 70 символів.',
      type: 'text',
      rows: 2,
      group: 'content',
    }),
    defineField({
      name: 'stats',
      title: 'Цифри',
      description: 'Від 3 до 6 пунктів. На комп’ютері — по 3 в рядку, на телефоні — по 2.',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          name: 'stat',
          title: 'Цифра',
          type: 'object',
          fields: [
            defineField({
              name: 'value',
              title: 'Значення',
              description: 'Число з одиницею, наприклад «99» або «1,5 км». Бажано до 8 символів.',
              type: 'string',
            }),
            defineField({
              name: 'label',
              title: 'Підпис',
              description: 'Що означає цифра. Бажано до 35 символів.',
              type: 'string',
            }),
          ],
          preview: { select: { title: 'value', subtitle: 'label' } },
        }),
      ],
      validation: (rule) => rule.max(6),
    }),
    imageField({
      name: 'image',
      title: 'Фото',
      description: 'Вертикальне фото праворуч унизу, від 600 px завширшки.',
      group: 'media',
    }),
  ],
  preview: {
    select: { title: 'title', media: 'image' },
    prepare: ({ title, media }) => ({ title: title || 'Цифри', subtitle: 'Секція', media }),
  },
});
