import type { SchemaTypeDefinition } from 'sanity';
import { blogType } from './documents/blogType';
import { categoryType } from './documents/categoryType';
import { correctionStyleType } from './documents/correctionStyleType';
import { faqsType } from './documents/faqsType';
import { learningModeType } from './documents/learningModeType';
import { marketingStepType } from './documents/marketingStepType';
import { pageType } from './documents/pageType';
import { pricing } from './documents/pricingType';
import {
  blockContent,
  faq,
  footerColumn,
  imageWithAlt,
  navDropdown,
  navLink,
  seo,
  socialLink,
  step,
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
    step,

    // documents
    pricing,
    pageType,
    faqsType,
    marketingStepType,
    learningModeType,
    correctionStyleType,
    categoryType,
    blogType,

    // singletons
    siteSettingType,
  ],
};
