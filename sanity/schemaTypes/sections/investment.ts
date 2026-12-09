import { defineArrayMember, defineField, defineType } from 'sanity';
import { imageField } from '../helpers';

/** Fixed number of benefits: the grid is 2 / 3 / 2 columns and is designed for exactly 6 */
const BENEFIT_COUNT = 6;

const line = (name: string, title: string, description: string, group: string, max = 30) =>
  defineField({ name, title, description, type: 'string', group, validation: (rule) => rule.max(max) });

const paragraph = (name: string, title: string, description: string, group: string, max: number, rows = 3) =>
  defineField({ name, title, description, type: 'text', rows, group, validation: (rule) => rule.max(max) });

/**
 * Three blocks on one forest background: "Investment", "Professional management", "FORMA 2.0 developer".
 * The Maestro, Forbes Next 250 and FORMA 2.0 logos live in code (agreed with the user).
 */
export const investment = defineType({
  name: 'investment',
  title: 'Інвестиції та девелопер',
  type: 'object',
  groups: [
    { name: 'invest', title: 'Інвестиція', default: true },
    { name: 'management', title: 'Управління' },
    { name: 'developer', title: 'Девелопер' },
    { name: 'media', title: 'Фон' },
  ],
  fields: [
    line('investTitleLine1', 'Заголовок — рядок 1', 'Рядки йдуть «драбинкою» з відступами, як у макеті. До 20 символів кожен.', 'invest', 25),
    line('investTitleLine2', 'Заголовок — рядок 2', 'До 20 символів.', 'invest', 25),
    line('investTitleLine3', 'Заголовок — рядок 3', 'До 20 символів.', 'invest', 25),
    paragraph('investLead', 'Ключова думка', 'Одне речення великим шрифтом під заголовком. До 120 символів.', 'invest', 140, 2),
    paragraph('investText', 'Опис', 'Абзац під ключовою думкою. До 250 символів.', 'invest', 300),
    defineField({
      name: 'benefits',
      title: 'Переваги',
      description: `Рівно ${BENEFIT_COUNT} карток з галочкою — сітка розрахована на цю кількість, тому додати чи видалити не можна. Кожна — до 50 символів. Порядок можна змінити перетягуванням.`,
      type: 'array',
      group: 'invest',
      options: { disableActions: ['add', 'addBefore', 'addAfter', 'remove', 'duplicate', 'copy'] },
      of: [defineArrayMember({ type: 'string', validation: (rule) => rule.max(60) })],
      validation: (rule) => rule.length(BENEFIT_COUNT).error(`Потрібно рівно ${BENEFIT_COUNT} переваг`),
    }),

    line('managementTitleLine1', 'Заголовок — рядок 1', 'Рядки йдуть «драбинкою», як у макеті. До 25 символів кожен.', 'management'),
    line('managementTitleLine2', 'Заголовок — рядок 2', 'До 30 символів.', 'management', 35),
    line('managementTitleLine3', 'Заголовок — рядок 3', 'До 25 символів.', 'management'),
    paragraph('managementLead', 'Ключова думка', 'Одне речення великим шрифтом. До 120 символів.', 'management', 140, 2),
    paragraph('managementText', 'Опис', 'Абзац під ключовою думкою. Під ним — логотипи Maestro і Forbes Next 250 (змінює розробник). До 300 символів.', 'management', 350, 4),

    line('developerTitle', 'Заголовок картки', 'Великий заголовок у світлій картці під логотипом FORMA 2.0. До 45 символів.', 'developer', 55),
    paragraph('developerLead', 'Ключова думка', 'Одне речення під заголовком. До 80 символів.', 'developer', 100, 2),
    paragraph('developerText', 'Опис', 'Абзац у картці. До 220 символів.', 'developer', 260),

    imageField({
      name: 'background',
      title: 'Фото на фоні всіх трьох блоків',
      description:
        'Вертикальне фото, від 2500 px завширшки. Верх — світлий туман під темним текстом, низ — ліс за карткою FORMA 2.0. Позначте точку фокуса.',
      group: 'media',
    }),
  ],
  preview: {
    select: { title: 'investTitleLine1', media: 'background' },
    prepare: ({ title, media }) => ({ title: title || 'Інвестиції та девелопер', subtitle: 'Секція', media }),
  },
});
