import { toTitleCase } from '@/lib/formatter';
import { CiTextAlignJustify } from 'react-icons/ci';
import { defineField, defineType } from 'sanity';

export const pageType = defineType({
  name: 'page',
  title: 'Pages',
  icon: CiTextAlignJustify,
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Page Name',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'type',
      title: 'Page Type',
      type: 'string',
      options: {
        list: [
          { title: 'Main Page', value: 'main' },
          { title: 'Utility Page', value: 'utility' },
        ],
      },
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Page Content',
      type: 'blockContent',
      hidden: ({ document }) => document?.type === 'main',
    }),
  ],
  preview: {
    select: {
      name: 'name',
      type: 'type',
    },
    prepare({ name, type }) {
      return {
        title: name ? toTitleCase(name) : 'Page title not specified',
        subtitle: type ? `${toTitleCase(type)}` : 'Page type not specified',
        media: CiTextAlignJustify,
      };
    },
  },
});
