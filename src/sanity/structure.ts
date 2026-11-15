import { CiSettings } from 'react-icons/ci';
import type { StructureResolver } from 'sanity/structure';

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('HaruBloom')
    .items([
      S.divider().title('Operations'),
      S.listItem()
        .id('siteSetting')
        .schemaType('siteSetting')
        .title('Site Settings')
        .child(
          S.editor()
            .id('siteSetting')
            .schemaType('siteSetting')
            .documentId('siteSetting'),
        ),
    ]);
