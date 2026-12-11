import { defineArrayMember, defineField, defineType } from 'sanity';
import { imageField, themeField } from '../helpers';

/** "Spaces for rest, work and returning to yourself" section: unit formats (studio, apartment, cottage) */
export const units = defineType({
  name: 'units',
  title: 'Формати (юніти)',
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
      description: 'Наприклад, «Простори для відпочинку,». Бажано до 30 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'titleLine2',
      title: 'Заголовок — другий рядок',
      description: 'На комп’ютері — з відступом праворуч. Бажано до 30 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'lead',
      title: 'Ключова думка',
      description: 'Ліва колонка під заголовком, великим шрифтом. Бажано до 170 символів.',
      type: 'text',
      rows: 3,
      group: 'content',
    }),
    defineField({
      name: 'text',
      title: 'Опис',
      description: 'Права колонка дрібнішим шрифтом. Бажано до 250 символів.',
      type: 'text',
      rows: 4,
      group: 'content',
    }),
    defineField({
      name: 'cards',
      title: 'Формати',
      description: 'Картки форматів. На комп’ютері — по 3 в рядку, на планшеті гортаються свайпом.',
      type: 'array',
      group: 'cards',
      of: [
        defineArrayMember({
          name: 'unitCard',
          title: 'Формат',
          type: 'object',
          fields: [
            imageField({
              name: 'image',
              title: 'Фото',
              description: 'Горизонтальне фото інтерʼєру, від 920 px завширшки.',
            }),
            defineField({
              name: 'title',
              title: 'Назва',
              description: 'Наприклад, «Котедж». Бажано до 20 символів.',
              type: 'string',
            }),
            defineField({
              name: 'specs',
              title: 'Характеристики',
              description: 'Рядки таблиці: підпис ліворуч, значення праворуч. До 6 рядків.',
              type: 'array',
              of: [
                defineArrayMember({
                  name: 'spec',
                  title: 'Рядок',
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'label',
                      title: 'Підпис',
                      description: 'Наприклад, «Площа:». Бажано до 25 символів.',
                      type: 'string',
                    }),
                    defineField({
                      name: 'value',
                      title: 'Значення',
                      description: 'Наприклад, «від 62 м²». Бажано до 20 символів.',
                      type: 'string',
                    }),
                  ],
                  preview: { select: { title: 'label', subtitle: 'value' } },
                }),
              ],
              validation: (rule) => rule.max(6),
            }),
            defineField({
              name: 'button',
              title: 'Кнопка',
              description: 'Якщо не вказати, куди веде, кнопка показується, але нікуди не веде.',
              type: 'button',
            }),
          ],
          preview: { select: { title: 'title', media: 'image' } },
        }),
      ],
      validation: (rule) => rule.max(6),
    }),
    themeField('settings'),
  ],
  preview: {
    select: { title: 'titleLine1', media: 'cards.0.image' },
    prepare: ({ title, media }) => ({ title: title || 'Формати', subtitle: 'Секція', media }),
  },
});
