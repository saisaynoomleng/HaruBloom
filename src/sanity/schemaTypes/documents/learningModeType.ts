import { toTitleCase } from '@/lib/formatter';
import { LucideBookOpen } from 'lucide-react';
import { defineField, defineType } from 'sanity';

export const learningModeType = defineType({
  name: 'learningMode',
  title: 'Learning Modes',
  icon: LucideBookOpen,
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Mode Title',
      description: 'Title for branding',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Mode Name',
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
      validation: (rule) => rule.required(),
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
        media: image ?? LucideBookOpen,
      };
    },
  },
});
