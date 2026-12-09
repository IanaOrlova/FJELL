import { defineArrayMember, defineField, defineType } from 'sanity';
import { imageField } from '../helpers';

const pointDescription = 'Положення точки й іконка на карті фіксовані, змінюються лише тексти.';

/** Slavsko section with the location map */
export const slavsko = defineType({
  name: 'slavsko',
  title: 'Локація (Славсько)',
  type: 'object',
  groups: [
    { name: 'content', title: 'Тексти', default: true },
    { name: 'media', title: 'Фото' },
    { name: 'map', title: 'Карта' },
  ],
  fields: [
    defineField({
      name: 'titleLine1',
      title: 'Заголовок — перший рядок',
      description: 'Наприклад, «Славсько — нова хвиля». До 30 символів.',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required().max(30),
    }),
    defineField({
      name: 'titleLine2',
      title: 'Заголовок — другий рядок',
      description: 'Показується зі зсувом праворуч, як у макеті. До 30 символів.',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.max(30),
    }),
    defineField({
      name: 'lead',
      title: 'Ключова думка',
      description: 'Одне речення великим шрифтом під заголовком. До 130 символів.',
      type: 'text',
      rows: 2,
      group: 'content',
      validation: (rule) => rule.max(150),
    }),
    defineField({
      name: 'text',
      title: 'Опис',
      description: 'Абзац дрібнішим шрифтом. До 350 символів.',
      type: 'text',
      rows: 4,
      group: 'content',
      validation: (rule) => rule.max(400),
    }),
    defineField({
      name: 'features',
      title: 'Переваги (список)',
      description: 'Короткі пункти поруч із картою. 3–5 пунктів, кожен до 50 символів.',
      type: 'array',
      of: [defineArrayMember({ type: 'string', validation: (rule) => rule.max(60) })],
      group: 'content',
      validation: (rule) => rule.max(6),
    }),
    imageField({
      name: 'background',
      title: 'Фонове фото',
      description:
        'Фото на весь фон секції (ліс, гори), від 2560 px завширшки. Поверх нього — затемнення, щоб світлий текст читався.',
      group: 'media',
      required: true,
    }),
    imageField({
      name: 'imageMain',
      title: 'Велике фото',
      description: 'Горизонтальне фото комплексу, від 1300 px завширшки.',
      group: 'media',
      required: true,
    }),
    imageField({
      name: 'imageSecondary',
      title: 'Мале фото',
      description: 'Вертикальне фото, що накладається на велике. Від 600 px завширшки. На телефоні не показується.',
      group: 'media',
    }),
    defineField({
      name: 'pointSkole',
      title: 'Точка: Сколівські бескиди',
      description: pointDescription,
      type: 'mapPoint',
      group: 'map',
    }),
    defineField({
      name: 'pointTustan',
      title: 'Точка: Тустань',
      description: pointDescription,
      type: 'mapPoint',
      group: 'map',
    }),
    defineField({
      name: 'pointStation',
      title: 'Точка: ЖД станція',
      description: pointDescription,
      type: 'mapPoint',
      group: 'map',
    }),
    defineField({
      name: 'pointPylypets',
      title: 'Точка: Гора Пилипець',
      description: pointDescription,
      type: 'mapPoint',
      group: 'map',
    }),
    defineField({
      name: 'pointShypit',
      title: 'Точка: Водоспад Шипіт',
      description: pointDescription,
      type: 'mapPoint',
      group: 'map',
    }),
    defineField({
      name: 'pointBorzhava',
      title: 'Точка: Гора Боржава',
      description: pointDescription,
      type: 'mapPoint',
      group: 'map',
    }),
  ],
  preview: {
    select: { title: 'titleLine1', media: 'imageMain' },
    prepare: ({ title, media }) => ({ title: title || 'Локація', subtitle: 'Секція', media }),
  },
});
