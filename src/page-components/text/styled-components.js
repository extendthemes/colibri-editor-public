import { TextStyledComponents } from '@/page-components/text/types';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';

const styledComponents = [
  {
    value: TextStyledComponents.CONTAINER,
    default: true,
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.typographyForContainer,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.NONE,
            BACKGROUND_TYPES_VALUES.GRADIENT,
          ],
        },
      },
    },
  },
  {
    name: 'listItem',
    value: 'listItem',
    internal: true,
    selector: 'li',
  },
  {
    name: 'list',
    value: 'list',
    internal: true,
    selector: 'ul, ol',
  },
  {
    name: 'orderedList',
    value: 'orderedList',
    internal: true,
    selector: 'ol',
  },
  {
    name: 'unOrderedList',
    value: 'unOrderedList',
    internal: true,
    selector: 'ul',
  },
];

export default styledComponents;
