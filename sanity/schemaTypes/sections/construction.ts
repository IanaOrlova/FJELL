import { defineArrayMember, defineField, defineType } from 'sanity';

/** Fixed number of stages: the grid is 6 / 3 / 2 columns and is designed for exactly 6 (agreed with the user) */
const STAGE_COUNT = 6;

/** "Construction progress": 6 rings with a percentage, date and stage name; the ring fills up on scroll */
export const construction = defineType({
  name: 'construction',
  title: 'Хід будівництва',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Заголовок секції',
      description: 'Великий заголовок над кругами. До 30 символів.',
      type: 'string',
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: 'stages',
      title: 'Етапи будівництва',
      description: `Рівно ${STAGE_COUNT} етапів — сітка розрахована на цю кількість, тому додати чи видалити не можна. Оновлюйте відсоток і дату, коли будівництво просувається. Порядок можна змінити перетягуванням.`,
      type: 'array',
      options: { disableActions: ['add', 'addBefore', 'addAfter', 'remove', 'duplicate', 'copy'] },
      of: [
        defineArrayMember({
          name: 'stage',
          title: 'Етап',
          type: 'object',
          fields: [
            defineField({
              name: 'percent',
              title: 'Відсоток виконання',
              description:
                'Ціле число від 0 до 100. На сайті червона дуга заповнює коло на цей відсоток, а цифра в центрі рахує від 0 до нього.',
              type: 'number',
              validation: (rule) => rule.min(0).max(100).integer().error('Введіть ціле число від 0 до 100'),
            }),
            defineField({
              name: 'date',
              title: 'Дата',
              description: 'Коли оновлено дані, наприклад «Липень 2026». Сірий текст під колом. До 20 символів.',
              type: 'string',
              validation: (rule) => rule.max(25),
            }),
            defineField({
              name: 'title',
              title: 'Назва етапу',
              description: 'Наприклад «Земляні роботи». До 25 символів, щоб уміщалося в один рядок.',
              type: 'string',
              validation: (rule) => rule.max(35),
            }),
          ],
          preview: {
            select: { title: 'title', percent: 'percent', date: 'date' },
            prepare: ({ title, percent, date }) => ({
              title: `${title || 'Етап'} — ${percent ?? 0}%`,
              subtitle: date,
            }),
          },
        }),
      ],
      validation: (rule) => rule.length(STAGE_COUNT).error(`Потрібно рівно ${STAGE_COUNT} етапів`),
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare: ({ title }) => ({ title: title || 'Хід будівництва', subtitle: 'Секція' }),
  },
});
