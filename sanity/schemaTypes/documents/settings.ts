import { defineArrayMember, defineField, defineType } from 'sanity';

/** Налаштування сайту (один документ): меню, SEO за замовчуванням */
export const settings = defineType({
  name: 'settings',
  title: 'Налаштування сайту',
  type: 'document',
  groups: [
    { name: 'menu', title: 'Меню', default: true },
    { name: 'seo', title: 'SEO за замовчуванням' },
  ],
  fields: [
    defineField({
      name: 'nav',
      title: 'Пункти меню',
      description:
        'Посилання в шапці (на планшеті й телефоні — у меню за кнопкою ☰). Перетягуйте, щоб змінити порядок.',
      type: 'array',
      of: [defineArrayMember({ type: 'navItem' })],
      group: 'menu',
      validation: (rule) => rule.max(10),
    }),
    defineField({
      name: 'menuButton',
      title: 'Кнопка в мобільному меню',
      description: 'Кнопка внизу відкритого меню на планшеті й телефоні.',
      type: 'button',
      group: 'menu',
    }),
    defineField({
      name: 'siteTitle',
      title: 'Назва сайту',
      description: 'Додається до заголовків сторінок у Google, наприклад «FJELL Mountain Resort».',
      type: 'string',
      group: 'seo',
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Опис для Google за замовчуванням',
      description: 'Для сторінок, де власний опис не заповнений. 120–160 символів.',
      type: 'text',
      rows: 3,
      group: 'seo',
      validation: (rule) => rule.max(180),
    }),
    defineField({
      name: 'ogImage',
      title: 'Картинка для соцмереж за замовчуванням',
      description: 'Показується, коли посиланням на сайт діляться в месенджерах. 1200×630 px.',
      type: 'image',
      group: 'seo',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Налаштування сайту' }),
  },
});
