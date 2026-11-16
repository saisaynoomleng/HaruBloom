import { toTitleCase } from '@/lib/formatter';
import { GiHealthCapsule } from 'react-icons/gi';
import { defineField, defineType } from 'sanity';

export const correctionStyleType = defineType({
  name: 'correctionStyle',
  title: 'Correction Styles',
  icon: GiHealthCapsule,
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Correction Title',
      description: 'Title for branding',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Correction Name',
      description: 'Actual name for the AI agent & PostgreSQL DB',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
      },
      validation: (rule) =>
        rule
          .required()
          .error('Slug is required to generate a page on the website'),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      description: 'Short summary to display on a card',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Description',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'features',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'imageUrl',
      type: 'imageWithAlt',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      excerpt: 'excerpt',
      image: 'imageUrl',
    },
    prepare({ title, excerpt, image }) {
      return {
        title: title ? toTitleCase(title) : 'Learning mode title not provided',
        subtitle: excerpt ? toTitleCase(excerpt) : 'Description not added',
        media: image ?? GiHealthCapsule,
      };
    },
  },
});
