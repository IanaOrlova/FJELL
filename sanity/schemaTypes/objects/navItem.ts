import { defineField, defineType } from 'sanity';

/** Пункт меню в шапці */
export const navItem = defineType({
  name: 'navItem',
  title: 'Пункт меню',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Текст',
      description: 'Назва пункту меню, 1–2 слова.',
      type: 'string',
      validation: (rule) => rule.required().max(25),
    }),
    defineField({
      name: 'href',
      title: 'Куди веде',
      description: 'Якір секції (наприклад, #location) або адреса сторінки (/about).',
      type: 'string',
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            !value || /^(#|\/|https?:\/\/)/.test(value) ? true : 'Посилання має починатися з #, / або https://',
          ),
    }),
  ],
  preview: {
    select: { title: 'label', subtitle: 'href' },
  },
});
