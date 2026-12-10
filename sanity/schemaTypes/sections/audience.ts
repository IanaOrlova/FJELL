import { defineArrayMember, defineField, defineType } from 'sanity';
import { imageField } from '../helpers';

const cardsDescription =
  'Рівно 6 карток: додавати й видаляти їх не можна, лише редагувати й міняти місцями. На комп’ютері кожна має своє місце в колажі за порядком у списку, на планшеті й телефоні картки гортаються свайпом. Пропорції фото фіксовані — позначте точку фокуса.';

/** "For those who go to the mountains for a state of mind" section: title, texts and 6 photo cards */
export const audience = defineType({
  name: 'audience',
  title: 'Для кого',
  type: 'object',
  groups: [
    { name: 'content', title: 'Тексти', default: true },
    { name: 'cards', title: 'Картки' },
    { name: 'media', title: 'Фон' },
  ],
  fields: [
    defineField({
      name: 'titleLine1',
      title: 'Заголовок — перший рядок',
      description: 'Кожен рядок має свій відступ, як у макеті. Бажано до 15 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'titleLine2',
      title: 'Заголовок — другий рядок',
      description: 'Бажано до 15 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'titleLine3',
      title: 'Заголовок — третій рядок',
      description: 'Бажано до 15 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'lead',
      title: 'Ключова думка',
      description: 'Одне речення великим шрифтом під заголовком. Бажано до 110 символів.',
      type: 'text',
      rows: 2,
      group: 'content',
    }),
    defineField({
      name: 'text',
      title: 'Опис',
      description: 'Абзац дрібнішим шрифтом. Бажано до 250 символів.',
      type: 'text',
      rows: 4,
      group: 'content',
    }),
    defineField({
      name: 'cards',
      title: 'Картки',
      description: cardsDescription,
      type: 'array',
      group: 'cards',
      // Fixed count: the client edits and reorders cards, but can't add or remove them
      options: { disableActions: ['add', 'addBefore', 'addAfter', 'remove', 'duplicate', 'copy'] },
      of: [
        defineArrayMember({
          name: 'audienceCard',
          title: 'Картка',
          type: 'object',
          fields: [
            imageField({
              name: 'image',
              title: 'Фото',
              description: 'Від 750 px завширшки. Без фото картка залишиться без зображення.',
            }),
            defineField({
              name: 'title',
              title: 'Заголовок',
              description: 'Для кого цей формат, наприклад «Для сімейного часу». Бажано до 40 символів.',
              type: 'string',
            }),
            defineField({
              name: 'text',
              title: 'Текст',
              description: 'Одне коротке речення. Бажано до 50 символів.',
              type: 'string',
            }),
          ],
          preview: { select: { title: 'title', subtitle: 'text', media: 'image' } },
        }),
      ],
      validation: (rule) => rule.length(6).error('Потрібно рівно 6 карток: кожна має своє місце в колажі'),
    }),
    imageField({
      name: 'background',
      title: 'Фонове фото',
      description:
        'Фото на весь фон секції (трава, гори), від 1700 px завширшки. Знизу на нього накладається затемнення, щоб світлий текст читався.',
      group: 'media',
    }),
  ],
  preview: {
    select: { title: 'titleLine1', media: 'background' },
    prepare: ({ title, media }) => ({ title: title || 'Для кого', subtitle: 'Секція', media }),
  },
});
