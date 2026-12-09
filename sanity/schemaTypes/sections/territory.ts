import { defineField, defineType } from 'sanity';

const titleLine = (n: number, description: string) =>
  defineField({
    name: `titleLine${n}`,
    title: `Заголовок — рядок ${n}`,
    description,
    type: 'string',
    validation: (rule) => rule.max(20),
  });

/**
 * "A thought-out territory for different scenarios" section.
 * Only texts are editable: the master plan, its labels and the swipe hint live in code
 * (labels are tied to points on the image — agreed with the user).
 */
export const territory = defineType({
  name: 'territory',
  title: 'Територія',
  type: 'object',
  fields: [
    titleLine(1, 'Рядки йдуть «драбинкою» з відступами, як у макеті. До 15 символів кожен.'),
    titleLine(2, 'До 15 символів.'),
    titleLine(3, 'До 15 символів.'),
    titleLine(4, 'До 15 символів.'),
    titleLine(5, 'До 15 символів.'),
    defineField({
      name: 'lead',
      title: 'Ключова думка',
      description: 'Одне речення великим шрифтом. На комп’ютері — праворуч від заголовка поверх карти. До 120 символів.',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.max(140),
    }),
    defineField({
      name: 'text',
      title: 'Опис',
      description: 'Абзац під ключовою думкою. До 240 символів.',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.max(280),
    }),
  ],
  preview: {
    select: { title: 'titleLine1' },
    prepare: ({ title }) => ({ title: title || 'Територія', subtitle: 'Секція (генплан — у коді)' }),
  },
});
