import { TbCategory } from 'react-icons/tb';
import { defineField, defineType } from 'sanity';

export const categoryType = defineType({
  name: 'category',
  icon: TbCategory,
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Category Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: (doc) => `${doc.name}-blog-category`,
      },
      validation: (rule) =>
        rule
          .required()
          .error(`Slug is required to generate a page on the website`),
    }),
  ],
});
