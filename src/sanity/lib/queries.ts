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

export const ALL_PRICING_QUERY = defineQuery(`*[_type == 'pricing'
 && defined(slug.current)]
  | order(pricePerMonth){
  _id,
  name,
  "features": includedFeatures[],
  "price": pricePerMonth,
  excerpt,
  isFeatured
}`);
