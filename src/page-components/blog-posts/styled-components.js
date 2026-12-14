import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';

export default [
  {
    name: 'postContainer',
    value: 'postContainer',
    selector: '.colibri_blog_post',
    default: true,
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.boxShadow,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
    states: [],
  },
  {
    name: 'postImage',
    value: 'postImage',
    selector:
      '.colibri_post_thumb .colibri_placeholder_image div' +
      ',.colibri_post_thumb img',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.boxShadow,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
    states: [],
  },
  {
    name: 'postCategoryContainer',
    value: 'postCategoryContainer',
    selector: '.colibri_post_category',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.boxShadow,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
  },
  {
    name: 'postCategory',
    value: 'postCategory',
    selector: '.colibri_post_category a',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.boxShadow,
        STYLE_TAB_ITEMS.typographyForText,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
    states: ['hover'],
  },
  {
    name: 'postTitle',
    value: 'postTitle',
    selector:
      '.colibri_post_title h1,.colibri_post_title h2,.colibri_post_title h3,.colibri_post_title h4,.colibri_post_title h5,.colibri_post_title h6',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.boxShadow,
        STYLE_TAB_ITEMS.typographyForText,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
    states: ['hover'],
  },
  {
    name: 'postExcerpt',
    value: 'postExcerpt',
    selector: '.colibri_post_excerpt p,.colibri_post_excerpt span',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.boxShadow,
        STYLE_TAB_ITEMS.typographyForText,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
    states: [],
  },
  {
    name: 'readMoreButton',
    value: 'readMoreButton',
    selector: '.colibri_post_read_more',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.boxShadow,
        STYLE_TAB_ITEMS.typographyForText,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
    states: ['hover', 'active'],
  },
  {
    name: 'metaDataBarContainer',
    value: 'metaDataBarContainer',
    selector: '.colibri_post_metadata',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.boxShadow,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
  },
  {
    name: 'metaDataBar',
    value: 'metaDataBar',
    selector: '.colibri_post_metadata a ,.colibri_post_metadata p',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.boxShadow,
        STYLE_TAB_ITEMS.typographyForText,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
  },
  {
    name: 'metaDataBarIconText',
    value: 'metaDataBarIconText',
    internal: true,
    selector: '.colibri_post_metadata a,.colibri_post_metadata p',
  },
  {
    name: 'metaDataBarIconSvg',
    value: 'metaDataBarIconSvg',
    internal: true,
    selector: '.colibri_post_metadata svg',
  },
  {
    name: 'metaDataBarIconPath',
    value: 'metaDataBarIconPath',
    internal: true,
    selector: '.colibri_post_metadata path',
  },
  {
    name: 'blogColumn',
    value: 'blogColumn',
    internal: true,
    selector: '.h-column',
  },
];
