---
name: sanity-schema
description: Створити або змінити схему Sanity (секцію, документ, обʼєкт) так, щоб клієнту було зрозуміло й зручно заповнювати. Використовувати під час додавання секції, нового типу контенту або полів у Sanity.
---

# Схема Sanity для клієнта

Спершу прочитай `.claude/rules/sanity.md`.

## Кроки
1. **Список полів із макета:** кожен текст, картинка, кнопка, повторюваний елемент. Хардкодом у компоненті лишається лише те, що клієнт точно не змінює (погодити в плані).
2. **Обовʼязковість:** спитай користувача, які поля обовʼязкові (якщо не вирішено в плані).
3. **Написати схему** в `sanity/schemaTypes/sections/<name>.ts` (секція), `documents/` або `objects/`. Підписи — мовою клієнта (для FJELL — українською):
   ```ts
   import { defineType, defineField } from 'sanity';
   import { imageField } from '../helpers';

   export const about = defineType({
     name: 'about',
     title: 'Про нас',
     type: 'object',
     groups: [
       { name: 'content', title: 'Тексти', default: true },
       { name: 'media', title: 'Фото' },
       { name: 'settings', title: 'Налаштування' },
     ],
     fields: [
       defineField({
         name: 'title',
         title: 'Заголовок',
         description: 'Головний заголовок секції. До 60 символів.',
         type: 'string',
         group: 'content',
         validation: (r) => r.required().max(80),
       }),
       // Картинка: hotspot, поле alt і попередження про важкий файл — уже в помічнику
       imageField({
         name: 'image',
         title: 'Фото',
         description: 'Горизонтальне фото, від 1600px завширшки. Позначте точку фокусу — вона лишиться в кадрі на телефоні.',
         group: 'media',
         required: true,
       }),
       defineField({
         name: 'imagePosition',
         title: 'Фото зліва чи справа',
         type: 'string',
         options: { list: [{ title: 'Зліва', value: 'left' }, { title: 'Справа', value: 'right' }], layout: 'radio' },
         initialValue: 'left',
         group: 'settings',
       }),
     ],
     preview: { select: { title: 'title', media: 'image' }, prepare: ({ title, media }) => ({ title: title || 'Про нас', subtitle: 'Секція', media }) },
   });
   ```
4. **Зареєструвати** тип у `sanity/schemaTypes/index.ts` і, якщо це секція, додати в масив секцій сторінки.
5. **Запит** у `src/lib/sanity/queries.ts` — лише потрібні поля; картинки з `asset->{ _id, url, metadata { dimensions, lqip } }`, `hotspot`, `crop`.
6. **Типи** пропсів компонента відповідають проєкції запиту. Опціональні поля обробляємо: секція не падає, якщо клієнт щось не заповнив (значення за замовчуванням — `src/data/defaults.ts`).
7. **Заповнити:** тексти й картинки з макета залити в Sanity (`node scripts/sanity-seed.mjs`), щоб клієнт бачив заповнені поля.

## Чек-лист
- [ ] У кожного поля `title` і `description` — зрозумілою клієнту мовою, з підказкою щодо довжини й розміру.
- [ ] Обовʼязкові поля з `validation`; обмеження довжини там, де це важливо для верстки.
- [ ] Картинки з `hotspot: true`, полем `alt`, попередженням про важкі файли (`imageField` з `sanity/schemaTypes/helpers.ts`).
- [ ] Поля згруповані, у масивів і документів є `preview`.
- [ ] Варіанти — `options.list` + `layout: 'radio'` з людськими підписами.
- [ ] Посилання — обʼєкт `link` (внутрішня сторінка або зовнішній url), а не гола строка.
- [ ] Документ із SEO містить обʼєкт `seo`.
- [ ] Поля заповнені контентом із макета.
