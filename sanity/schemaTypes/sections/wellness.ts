import { defineArrayMember, defineField, defineType } from 'sanity';
import { imageField } from '../helpers';

/** "Rest that brings back balance" section: full-section photo, texts and a numbered list */
export const wellness = defineType({
  name: 'wellness',
  title: 'Wellness',
  type: 'object',
  groups: [
    { name: 'content', title: 'Тексти', default: true },
    { name: 'media', title: 'Фото' },
  ],
  fields: [
    defineField({
      name: 'titleLine1',
      title: 'Заголовок — перший рядок',
      description: 'Рядки йдуть «драбинкою» з відступами, як у макеті. Бажано до 15 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'titleLine2',
      title: 'Заголовок — другий рядок',
      description: 'Бажано до 15 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'titleLine3',
      title: 'Заголовок — третій рядок',
      description: 'Бажано до 15 символів.',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'lead',
      title: 'Ключова думка',
      description: 'Одне речення великим шрифтом праворуч від заголовка. Бажано до 80 символів.',
      type: 'text',
      rows: 2,
      group: 'content',
    }),
    defineField({
      name: 'text',
      title: 'Опис',
      description: 'Абзац під ключовою думкою. Бажано до 220 символів.',
      type: 'text',
      rows: 4,
      group: 'content',
    }),
    defineField({
      name: 'features',
      title: 'Нумерований список',
      description: 'Пункти внизу зліва на фото. Номери ставляться автоматично. До 8 пунктів, кожен бажано до 25 символів.',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      group: 'content',
      validation: (rule) => rule.max(8),
    }),
    imageField({
      name: 'background',
      title: 'Фото на всю секцію',
      description:
        'Горизонтальне фото, від 2500 px завширшки. Верх фото — світле небо під темним текстом. На телефоні фото обрізається з боків — позначте точку фокуса.',
      group: 'media',
    }),
  ],
  preview: {
    select: { title: 'titleLine1', media: 'background' },
    prepare: ({ title, media }) => ({ title: title || 'Wellness', subtitle: 'Секція', media }),
  },
});
