import { defineField, defineType } from 'sanity';
import { FaRegNewspaper } from 'react-icons/fa';
import { formatDateUS, toTitleCase } from '@/lib/formatter';

export const blogType = defineType({
  name: 'blog',
  icon: FaRegNewspaper,
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Blog Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
      },
      validation: (rule) =>
        rule
          .required()
          .error(`Slug is required to generate a page on the website`),
    }),
    defineField({
      name: 'category',
      title: 'Blog Category',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'minRead',
      title: 'Duration',
      description: 'Reading duration in minutes',
      type: 'number',
      initialValue: 5,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'date',
      validation: (rule) =>
        rule.required().error(`Published date helps users sorting the blogs`),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      description: 'Short summary of the blog to display on the blog card',
      type: 'text',
      validation: (rule) =>
        rule.required().error(`Excerpt is required to display on the website`),
    }),
    defineField({
      name: 'body',
      title: 'Blog Content',
      type: 'blockContent',
      validation: (rule) =>
        rule
          .required()
          .error(`Blog needs text content to display on the website`),
    }),
    defineField({
      name: 'imageUrl',
      title: 'Blog cover photo',
      type: 'imageWithAlt',
      validation: (rule) => rule.required().error(`Image helps the blogs`),
    }),
    defineField({
      name: 'seo',
      type: 'seo',
      validation: (rule) =>
        rule
          .required()
          .error(
            `SEO helps sharing on another platforms and boost Google search engine optimization`,
          ),
    }),
  ],
  preview: {
    select: {
      name: 'name',
      category: 'category.name',
      date: 'publishedAt',
      image: 'imageUrl',
    },
    prepare({ name, category, date, image }) {
      return {
        title: name ? toTitleCase(name) : 'Blog title not specified',
        subtitle:
          category &&
          date &&
          `Category: ${toTitleCase(category)} | Date: ${formatDateUS(date)}`,
        media: image ?? FaRegNewspaper,
      };
    },
  },
});
