import { toTitleCase } from '@/lib/formatter';
import { CiCircleQuestion } from 'react-icons/ci';
import { defineField, defineType } from 'sanity';

export const faqsType = defineType({
  name: 'faqs',
  icon: CiCircleQuestion,
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'FAQs Name',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: (doc) => `${doc.name}-faqs`,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      of: [{ type: 'faq' }],
    }),
  ],
  preview: {
    select: {
      name: 'name',
    },
    prepare({ name }) {
      return {
        title: name ? toTitleCase(name) : 'FAQs title not specified',
        media: CiCircleQuestion,
      };
    },
  },
});
