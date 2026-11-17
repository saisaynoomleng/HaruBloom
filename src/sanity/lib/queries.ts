import { defineQuery } from 'next-sanity';

export const HEADER_QUERY = defineQuery(`*[_type == 'siteSetting'][0]{
  navLinks[]{
    _key,
    _type,
    label,
    href,
    isButton,
    isExternal,
    title,
    links[]{
      _key,
      label,
      href,
    }
  }
}`);

export const FOOTER_QUERY = defineQuery(`*[_type == 'siteSetting'][0]{
   footerText,
    "columns": footerColumns[]{
      _key,
      title,
      links[]{
        _key,
        href,
        label
      }
    },
  socialLinks[]{
    _key,
    platform,
    url
  }
}`);
