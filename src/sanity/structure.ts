import type { StructureResolver } from 'sanity/structure';

import {
  CiCircleQuestion,
  CiMoneyBill,
  CiSettings,
  CiTextAlignJustify,
} from 'react-icons/ci';
import { GrSteps } from 'react-icons/gr';
import { LucideBookOpen } from 'lucide-react';
import { GiHealthCapsule } from 'react-icons/gi';
import { TbCategory } from 'react-icons/tb';
import { FaRegNewspaper } from 'react-icons/fa';

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('HaruBloom')
    .items([
      S.divider().title('Operations'),
      S.listItem()
        .id('siteSetting')
        .schemaType('siteSetting')
        .icon(CiSettings)
        .title('Site Settings')
        .child(
          S.editor()
            .id('siteSetting')
            .schemaType('siteSetting')
            .documentId('siteSetting'),
        ),
      S.documentTypeListItem('subscription')
        .title('Subscription Plans')
        .icon(CiMoneyBill),

      S.divider().title('Features'),
      S.documentTypeListItem('learningMode')
        .title('Learning Modes')
        .icon(LucideBookOpen),
      S.documentTypeListItem('correctionStyle')
        .title('Correction Styles')
        .icon(GiHealthCapsule),

      S.divider().title('Pages'),
      S.documentTypeListItem('page').title('Pages').icon(CiTextAlignJustify),
      S.documentTypeListItem('marketingStep').title('Steps').icon(GrSteps),

      S.divider().title('Marketing'),
      S.documentTypeListItem('faqs').title('FAQs').icon(CiCircleQuestion),
      S.documentTypeListItem('category').title('Categories').icon(TbCategory),
      S.documentTypeListItem('blog').title('Blogs').icon(FaRegNewspaper),
    ]);
