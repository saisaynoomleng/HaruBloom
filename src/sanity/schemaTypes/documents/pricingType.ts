import { formatPriceInUSD, toTitleCase } from '@/lib/formatter';
import { CiMoneyBill } from 'react-icons/ci';
import { defineField, defineType } from 'sanity';

export const pricing = defineType({
  name: 'pricing',
  title: 'Pricing',
  icon: CiMoneyBill,
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: (doc) => `${doc.name}-subscription`,
      },
      validation: (rule) =>
        rule
          .required()
          .error(`Slug is required to generate a page on the website`),
    }),
    defineField({
      name: 'excerpt',
      title: 'Summary',
      description: 'Short summary to display on pricing card',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'pricePerMonth',
      title: 'Price/month',
      type: 'number',
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: 'includedFeatures',
      title: 'Included Features',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'isFeatured',
      type: 'boolean',
      initialValue: false,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      name: 'name',
      price: 'pricePerMonth',
    },
    prepare({ name, price }) {
      return {
        title: name ? toTitleCase(name) : 'Subscription name not specified',
        subtitle: `Price: ${formatPriceInUSD(price)}/month`,
        media: CiMoneyBill,
      };
    },
  },
});
