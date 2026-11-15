import { type SchemaTypeDefinition } from 'sanity';
import {
  blockContent,
  faq,
  footerColumn,
  imageWithAlt,
  navDropdown,
  navLink,
  seo,
  socialLink,
} from './shareTypes';
import { siteSettingType } from './singleton/siteSettingType';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // share types
    imageWithAlt,
    blockContent,
    seo,
    socialLink,
    faq,
    navLink,
    navDropdown,
    footerColumn,

    // singletons
    siteSettingType,
  ],
};
