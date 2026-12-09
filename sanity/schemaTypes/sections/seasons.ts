import { defineArrayMember, defineField, defineType } from 'sanity';
import { imageField } from '../helpers';

/** Fixed number of cards: the 2-column grid is designed for exactly 6 */
const CARD_COUNT = 6;

/** "One location — different states" section: texts and season photo cards */
export const seasons = defineType({
  name: 'seasons',
  title: 'Сезони',
  type: 'object',
  groups: [
    { name: 'content', title: 'Тексти', default: true },
    { name: 'cards', title: 'Картки' },
  ],
  fields: [
    defineField({
      name: 'titleLine1',
      title: 'Заголовок — перший рядок',
      description: 'До 20 символів.',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.max(25),
    }),
    defineField({
      name: 'titleLine2',
      title: 'Заголовок — другий рядок',
      description: 'Друкується з відступом, як у макеті. До 20 символів.',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.max(25),
    }),
    defineField({
      name: 'lead',
      title: 'Ключова думка',
      description: 'Одне речення великим шрифтом праворуч від заголовка. До 120 символів.',
      type: 'text',
      rows: 2,
      group: 'content',
      validation: (rule) => rule.max(140),
    }),
    defineField({
      name: 'text',
      title: 'Опис',
      description: 'Абзац під ключовою думкою. До 280 символів.',
      type: 'text',
      rows: 4,
      group: 'content',
      validation: (rule) => rule.max(320),
    }),
    defineField({
      name: 'cards',
      title: 'Картки',
      description: `Рівно ${CARD_COUNT} карток — сітка розрахована на цю кількість, тому додати чи видалити картку не можна. Порядок можна змінити перетягуванням.`,
      type: 'array',
      group: 'cards',
      // Fixed count: the client edits and reorders cards, but can't add or remove them
      options: { disableActions: ['add', 'addBefore', 'addAfter', 'remove', 'duplicate', 'copy'] },
      of: [
        defineArrayMember({
          name: 'seasonCard',
          title: 'Картка',
          type: 'object',
          fields: [
            imageField({
              name: 'image',
              title: 'Фото',
              description:
                'Фото на всю картку, від 1400 px завширшки. На телефоні картка квадратна — позначте точку фокуса.',
            }),
            defineField({
              name: 'title',
              title: 'Заголовок',
              description: 'Наприклад, «Winter: лижі, SPA, камін». До 45 символів.',
              type: 'string',
              validation: (rule) => rule.max(50),
            }),
            defineField({
              name: 'text',
              title: 'Підпис',
              description: 'Одне коротке речення під заголовком. До 60 символів.',
              type: 'string',
              validation: (rule) => rule.max(70),
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'text', media: 'image' },
          },
        }),
      ],
      validation: (rule) => rule.length(CARD_COUNT).error(`Потрібно рівно ${CARD_COUNT} карток`),
    }),
  ],
  preview: {
    select: { title: 'titleLine1', media: 'cards.0.image' },
    prepare: ({ title, media }) => ({ title: title || 'Сезони', subtitle: 'Секція', media }),
  },
});
