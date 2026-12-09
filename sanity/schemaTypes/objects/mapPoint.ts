import { defineField, defineType } from 'sanity';

/** A point on the Slavsko section map. The point's position and icon are fixed in the design */
export const mapPoint = defineType({
  name: 'mapPoint',
  title: 'Точка на карті',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Назва',
      description: 'Назва місця великими літерами, 1–3 слова. До 30 символів.',
      type: 'string',
      validation: (rule) => rule.required().max(30),
    }),
    defineField({
      name: 'line1',
      title: 'Перший рядок',
      description: 'Відстань, наприклад «40 км». До 20 символів.',
      type: 'string',
      validation: (rule) => rule.max(20),
    }),
    defineField({
      name: 'line2',
      title: 'Другий рядок',
      description: 'Час у дорозі, наприклад «50 хв. на авто». Можна залишити порожнім. До 20 символів.',
      type: 'string',
      validation: (rule) => rule.max(20),
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'line1' },
  },
});
