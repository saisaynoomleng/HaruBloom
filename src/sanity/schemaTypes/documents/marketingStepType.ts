import { defineField, defineType } from 'sanity';
import { GrSteps } from 'react-icons/gr';
import { toTitleCase } from '@/lib/formatter';

export const marketingStepType = defineType({
  name: 'marketingStep',
  title: 'Marketing Steps',
  icon: GrSteps,
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Step name',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
      },
    }),
    defineField({
      name: 'steps',
      title: 'All Steps',
      type: 'array',
      of: [{ type: 'step' }],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      name: 'name',
    },
    prepare({ name }) {
      return {
        title: name ? toTitleCase(name) : 'Step title not specified',
        media: GrSteps,
      };
    },
  },
});
