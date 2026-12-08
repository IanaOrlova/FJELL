import { defineField } from 'sanity';

interface ImageFieldOptions {
  name: string;
  title: string;
  description: string;
  group?: string;
  required?: boolean;
}

/**
 * Поле картинки за правилами проєкту: hotspot + crop, необов'язковий alt,
 * попередження (не помилка) для надто великих файлів.
 */
export function imageField({ name, title, description, group, required = false }: ImageFieldOptions) {
  return defineField({
    name,
    title,
    description,
    type: 'image',
    group,
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Опис фото (alt)',
        description:
          'Що зображено на фото — для пошукових систем і людей, які не бачать екран. Якщо залишити порожнім, підставиться назва сторінки.',
        type: 'string',
      }),
    ],
    validation: (rule) => {
      const base = required ? rule.required().error('Додайте фото') : rule;
      return base.custom((image) => {
        const ref = (image as { asset?: { _ref?: string } } | undefined)?.asset?._ref;
        if (!ref) return true;
        // Формат _ref: image-<id>-<ширина>x<висота>-<формат>
        const [width] = (ref.split('-')[2] ?? '').split('x').map(Number);
        return width > 5000
          ? { message: 'Файл дуже великий — краще завантажити фото до 5000 px завширшки', level: 'warning' }
          : true;
      });
    },
  });
}
