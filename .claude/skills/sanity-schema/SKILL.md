---
name: sanity-schema
description: Создать или изменить схему Sanity (секцию, документ, объект) так, чтобы клиенту было понятно и удобно заполнять. Использовать при добавлении секции, нового типа контента или полей в Sanity.
---

# Схема Sanity для клиента

Сначала прочитай `.claude/rules/sanity.md`.

## Шаги
1. **Список полей из макета:** каждый текст, картинка, кнопка, повторяющийся элемент. Хардкодом в компоненте остаётся только то, что клиент точно не меняет (согласовать в плане).
2. **Обязательность:** спроси пользователя, какие поля обязательны (если не решено в плане).
3. **Написать схему** в `sanity/schemaTypes/sections/<name>.ts` (секция), `documents/` или `objects/`:
   ```ts
   import { defineType, defineField, defineArrayMember } from 'sanity';

   export const about = defineType({
     name: 'about',
     title: 'О нас',
     type: 'object',
     groups: [
       { name: 'content', title: 'Контент', default: true },
       { name: 'media', title: 'Медиа' },
       { name: 'settings', title: 'Настройки' },
     ],
     fields: [
       defineField({
         name: 'title',
         title: 'Заголовок',
         description: 'Главный заголовок секции. До 60 символов.',
         type: 'string',
         group: 'content',
         validation: (r) => r.required().max(80),
       }),
       defineField({
         name: 'image',
         title: 'Фото',
         description: 'Горизонтальное фото, от 1600px по ширине. Отметьте точку фокуса — она останется в кадре на телефоне.',
         type: 'image',
         options: { hotspot: true },
         group: 'media',
         fields: [
           defineField({
             name: 'alt',
             title: 'Описание фото',
             description: 'Что изображено — для поисковиков и незрячих. Если оставить пустым, подставится название страницы.',
             type: 'string',
           }),
         ],
         validation: (r) =>
           r.custom((img) => {
             const [w] = (img?.asset?._ref?.split('-')[2] ?? '').split('x').map(Number);
             return w > 5000 ? { message: 'Файл очень большой — лучше загрузить до 5000px', level: 'warning' } : true;
           }),
       }),
       defineField({
         name: 'imagePosition',
         title: 'Фото слева или справа',
         type: 'string',
         options: { list: [{ title: 'Слева', value: 'left' }, { title: 'Справа', value: 'right' }], layout: 'radio' },
         initialValue: 'left',
         group: 'settings',
       }),
     ],
     preview: { select: { title: 'title', media: 'image' }, prepare: ({ title, media }) => ({ title: title || 'О нас', subtitle: 'Секция', media }) },
   });
   ```
4. **Зарегистрировать** тип в `sanity/schemaTypes/index.ts` и, если это секция, добавить в массив секций страницы.
5. **Запрос** в `src/lib/sanity/queries.ts` — только нужные поля; картинки с `asset->{ _id, url, metadata { dimensions, lqip } }`, `hotspot`, `crop`.
6. **Типы** пропов компонента соответствуют проекции запроса. Опциональные поля обрабатываем: секция не падает, если клиент что-то не заполнил.

## Чек-лист
- [ ] У каждого поля `title` и `description` — понятным клиенту языком, с подсказкой по длине и размеру.
- [ ] Обязательные поля с `validation`; ограничения длины там, где важно для вёрстки.
- [ ] Картинки с `hotspot: true`, поле `alt`, предупреждение о тяжёлых файлах.
- [ ] Поля сгруппированы, у массивов и документов есть `preview`.
- [ ] Варианты — `options.list` + `layout: 'radio'` с человеческими подписями.
- [ ] Ссылки — объект `link` (внутренняя страница или внешний url), а не голая строка.
- [ ] Документ с SEO содержит объект `seo`.
