import { defineField, defineType } from 'sanity';

/** Кнопка: текст + куди веде (якір секції, сторінка або зовнішнє посилання) */
export const button = defineType({
  name: 'button',
  title: 'Кнопка',
  type: 'object',
  fields: [
    defineField({
      name: 'text',
      title: 'Текст кнопки',
      description: 'Коротко, 1–3 слова. До 30 символів.',
      type: 'string',
      validation: (rule) => rule.required().max(30),
    }),
    defineField({
      name: 'href',
      title: 'Куди веде',
      description:
        'Якір секції на цій сторінці (наприклад, #request — форма заявки), адреса сторінки (/about) або повне посилання (https://…). Якщо залишити порожнім, кнопка нікуди не веде.',
      type: 'string',
      validation: (rule) =>
        rule.custom((value) => {
          if (!value) return true;
          return /^(#|\/|https?:\/\/|mailto:|tel:)/.test(value)
            ? true
            : 'Посилання має починатися з #, /, https://, mailto: або tel:';
        }),
    }),
  ],
  preview: {
    select: { title: 'text', subtitle: 'href' },
  },
});
