import { defineArrayMember, defineField, defineType } from 'sanity';

/** FAQ: title, subtitle and an accordion of questions (only one open at a time). The forest strip is decor in code. */
export const faq = defineType({
  name: 'faq',
  title: 'Питання та відповіді',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Заголовок секції',
      description: 'Великий заголовок зліва від питань. До 50 символів.',
      type: 'string',
      validation: (rule) => rule.max(60),
    }),
    defineField({
      name: 'subtitle',
      title: 'Підзаголовок',
      description: 'Коротке речення під заголовком. До 100 символів.',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.max(120),
    }),
    defineField({
      name: 'items',
      title: 'Питання',
      description:
        'Список питань-«гармошок»: клік по питанню відкриває відповідь, одночасно відкрита лише одна. Можна додавати, видаляти й перетягувати питання. Рекомендуємо до 12 питань.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'faqItem',
          title: 'Питання',
          type: 'object',
          fields: [
            defineField({
              name: 'question',
              title: 'Питання',
              description: 'Текст на закритій картці. До 90 символів — так уміщається у два рядки.',
              type: 'string',
              validation: (rule) => rule.max(100),
            }),
            defineField({
              name: 'answer',
              title: 'Відповідь',
              description: 'Текст, що відкривається під питанням. Новий рядок (Enter) — новий абзац. До 800 символів.',
              type: 'text',
              rows: 5,
              validation: (rule) => rule.max(1000),
            }),
          ],
          preview: {
            select: { title: 'question', subtitle: 'answer' },
            prepare: ({ title, subtitle }) => ({ title: title || 'Питання без тексту', subtitle }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare: ({ title }) => ({ title: title || 'Питання та відповіді', subtitle: 'Секція' }),
  },
});
