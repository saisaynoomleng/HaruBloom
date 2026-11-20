import { toTitleCase } from '@/lib/formatter';
import {
  CiCircleQuestion,
  CiFacebook,
  CiImageOn,
  CiLink,
  CiTextAlignJustify,
} from 'react-icons/ci';
import { FaTable } from 'react-icons/fa';
import { defineArrayMember, defineField, defineType } from 'sanity';

export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  type: 'image',
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      validation: (rule) =>
        rule
          .required()
          .error(
            `Alternative text is requried for screen reader & accessibility`,
          ),
    }),
  ],
});

export const blockContent = defineType({
  name: 'blockContent',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'imageWithAlt',
      icon: CiImageOn,
    }),
    defineArrayMember({
      type: 'table',
      icon: FaTable,
    }),
    defineArrayMember({
      type: 'block',
      lists: [
        { title: 'Numbered', value: 'number' },
        { title: 'Bullet', value: 'bullet' },
      ],
      marks: {
        decorators: [
          { title: 'B', value: 'strong' },
          { title: 'I', value: 'em' },
        ],
        annotations: [
          {
            name: 'link',
            title: 'External Link',
            icon: CiLink,
            type: 'object',
            fields: [
              defineField({
                name: 'href',
                title: 'URL',
                type: 'url',
              }),
            ],
          },
        ],
      },
    }),
  ],
});

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({
      name: 'metaTitle',
      type: 'string',
    }),
    defineField({
      name: 'metaDescription',
      type: 'text',
    }),
    defineField({
      name: 'ogImage',
      type: 'imageWithAlt',
    }),
    defineField({
      name: 'noIndex',
      type: 'boolean',
      initialValue: false,
    }),
  ],
});

export const socialLink = defineType({
  name: 'socialLink',
  type: 'object',
  fields: [
    defineField({
      name: 'platform',
      type: 'string',
    }),
    defineField({
      name: 'url',
      type: 'url',
    }),
  ],
  preview: {
    select: {
      title: 'platform',
    },
    prepare({ title }) {
      return {
        title: title ? toTitleCase(title) : 'Platform not provided',
        media: CiFacebook,
      };
    },
  },
});

export const faq = defineType({
  name: 'faq',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
    }),
    defineField({
      name: 'body',
      type: 'text',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }) {
      return {
        title: title ? toTitleCase(title) : 'FAQ title not provided',
        media: CiCircleQuestion,
      };
    },
  },
});

export const navLink = defineType({
  name: 'navLink',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      type: 'string',
    }),
    defineField({
      name: 'href',
      type: 'string',
    }),
    defineField({
      name: 'isButton',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'isExternal',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'label',
    },
    prepare({ title }) {
      return {
        title: title ? toTitleCase(title) : 'Link label not provided',
        media: CiLink,
      };
    },
  },
});

export const navDropdown = defineType({
  name: 'navDropdown',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
    }),
    defineField({
      name: 'links',
      type: 'array',
      of: [{ type: 'navLink' }],
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }) {
      return {
        title: title ? toTitleCase(title) : 'Link title not provided',
        media: CiLink,
      };
    },
  },
});

export const footerColumn = defineType({
  name: 'footerColumn',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
    }),
    defineField({
      name: 'links',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              type: 'string',
            }),
            defineField({
              name: 'href',
              type: 'string',
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }) {
      return {
        title: title ? toTitleCase(title) : 'Footer title not provided',
        media: CiTextAlignJustify,
      };
    },
  },
});

export const step = defineType({
  name: 'step',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
    }),
    defineField({
      name: 'step',
      type: 'number',
    }),
    defineField({
      name: 'body',
      type: 'text',
    }),
    defineField({
      name: 'hasButton',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'cta',
      type: 'object',
      fields: [
        defineField({
          name: 'label',
          type: 'string',
        }),
        defineField({
          name: 'href',
          type: 'string',
        }),
      ],
      hidden: ({ parent }) => !parent?.hasButton,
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
      step: 'step',
      image: 'imageUrl',
    },
    prepare({ title, step, image }) {
      const formatTitle = title
        ? toTitleCase(title)
        : 'Step title not provided';

      return {
        title: formatTitle,
        subtitle: `Step: ${step}`,
        media: image,
      };
    },
  },
});
