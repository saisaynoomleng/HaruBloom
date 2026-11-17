import { defineArrayMember, defineField, defineType } from 'sanity';
import { CiSettings } from 'react-icons/ci';

export const siteSettingType = defineType({
  name: 'siteSetting',
  icon: CiSettings,
  type: 'document',
  groups: [
    { name: 'branding', title: 'Branding' },
    { name: 'navigation', title: 'Navigation' },
    { name: 'footer', title: 'Footer' },
  ],
  fields: [
    // branding
    defineField({
      name: 'siteName',
      type: 'string',
      group: 'branding',
    }),
    defineField({
      name: 'primaryLogo',
      type: 'imageWithAlt',
      validation: (rule) => rule.required(),
      group: 'branding',
    }),
    defineField({
      name: 'secondaryLogo',
      type: 'imageWithAlt',
      group: 'branding',
    }),
    defineField({
      name: 'seo',
      type: 'seo',
      group: 'branding',
    }),

    // navigation
    defineField({
      name: 'navLinks',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'link',
          type: 'navLink',
        }),
        defineArrayMember({
          name: 'dropdown',
          type: 'navDropdown',
        }),
      ],
      group: 'navigation',
    }),

    // footer
    defineField({
      name: 'footerText',
      type: 'text',
      validation: (rule) => rule.required(),
      group: 'footer',
    }),
    defineField({
      name: 'footerColumns',
      type: 'array',
      of: [{ type: 'footerColumn' }],
      group: 'footer',
    }),

    defineField({
      name: 'socialLinks',
      type: 'array',
      of: [{ type: 'socialLink' }],
    }),
  ],
});
