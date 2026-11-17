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
  step,
} from './shareTypes';
import { siteSettingType } from './singleton/siteSettingType';
import { pricing } from './documents/pricingType';
import { pageType } from './documents/pageType';
import { faqsType } from './documents/faqsType';
import { marketingStepType } from './documents/marketingStepType';
import { learningModeType } from './documents/learningModeType';
import { correctionStyleType } from './documents/correctionStyleType';
import { categoryType } from './documents/categoryType';
import { blogType } from './documents/blogType';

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
