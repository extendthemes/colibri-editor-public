<script>
import { ColumnSettings } from '@/page-components/column/settings';
import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.boxShadow,
];
let settings = {
  ...ColumnSettings,
  menuItems: [
    DEFAULT_MENU_ITEMS.EDIT,
    DEFAULT_MENU_ITEMS.COPY_STYLE,
    DEFAULT_MENU_ITEMS.PASTE_STYLE,
  ],
  states: [],
  background: {
    types: [BACKGROUND_TYPES_VALUES.GRADIENT, BACKGROUND_TYPES_VALUES.IMAGE],
  },
  styleTabItems,
};

import Column from '@/page-components/column/Column';
export default {
  name: 'HopLoopItem',
  extends: Column,
  data() {
    return {
      sortableConfig: {
        group: {
          put: {
            inheritance: {
              fromThisVNode: true,
            },
          },
        },
      },
      sortableOptions: {
        group: {
          put: ['blogComponents', 'column'],
        },
      },
    };
  },
  settings,
  computed: {
    postClasses() {
      return (this.resolveShortcode('[colibri_post_class]') || '').split(/\s+/);
    },
    postId() {
      return this.resolveShortcode('[colibri_post_id]');
    },
    outerExtraClasses() {
      return this.postClasses.concat('masonry-item');
    },
  },
  created() {
    if (this.$parent.isSinglePost) {
      _.set(settings, 'ui.menuComponent', false);
    }
  },
};
</script>

<style scoped>
</style>
