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
      name: 'image',
      type: 'imageWithAlt',
    }),
    defineArrayMember({
      type: 'block',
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
});

export const navLink = defineType({
  name: 'navLink',
  type: 'object',
  fields: [
    defineField({
      name: 'lable',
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
});

export const footerColumn = defineType({
  name: 'footerColumn',
  type: 'array',
  of: [
    defineArrayMember({
      name: 'title',
      type: 'string',
    }),
    defineArrayMember({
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
});
