import { defineArrayMember, defineField, defineType } from 'sanity';
import { imageField, themeField } from '../helpers';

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
    { name: 'settings', title: 'Налаштування' },
  ],
  fields: [
    defineField({
      name: 'titleLine1',
      title: 'Заголовок — перший рядок',
      description: 'Бажано до 20 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'titleLine2',
      title: 'Заголовок — другий рядок',
      description: 'Друкується з відступом, як у макеті. Бажано до 20 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'lead',
      title: 'Ключова думка',
      description: 'Одне речення великим шрифтом праворуч від заголовка. Бажано до 120 символів.',
      type: 'text',
      rows: 2,
      group: 'content',
    }),
    defineField({
      name: 'text',
      title: 'Опис',
      description: 'Абзац під ключовою думкою. Бажано до 280 символів.',
      type: 'text',
      rows: 4,
      group: 'content',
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
              description: 'Наприклад, «Winter: лижі, SPA, камін». Бажано до 45 символів.',
              type: 'string',
            }),
            defineField({
              name: 'text',
              title: 'Підпис',
              description: 'Одне коротке речення під заголовком. Бажано до 60 символів.',
              type: 'string',
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'text', media: 'image' },
          },
        }),
      ],
      validation: (rule) => rule.length(CARD_COUNT).error(`Потрібно рівно ${CARD_COUNT} карток`),
    }),
    themeField('settings'),
  ],
  preview: {
    select: { title: 'titleLine1', media: 'cards.0.image' },
    prepare: ({ title, media }) => ({ title: title || 'Сезони', subtitle: 'Секція', media }),
  },
});
