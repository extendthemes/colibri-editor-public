
<script>
import Component from '@/page-components/blog/loop/Loop';
import { loopDefaultStructure as nodeStructure } from '@/page-components/blog/loop/data/defaults';
import { RowSettings } from '@/page-components/row/data/settings';
import {
  DEFAULT_MENU_ITEMS,
  STYLE_TAB_ITEMS,
} from '@/common/node-structure/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';
import _ from '@/common/utils/lodash';
import TopSettingsMenu from '@/page-components/base/ui/settings-menu/TopSettingsMenu';
function nodeStructureLoop(value) {
  let node = _.cloneDeep(value);
  node.props.layout.horizontalGap = 0;
  node.props.layout.horizontalInnerGap = 0;
  node.props.layout.verticalGap = 0;
  node.props.layout.verticalInnerGap = 0;
  node.props.layout.itemsPerRow = 1;
  return node;
}

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.boxShadow,
];

const settings = {
  ...RowSettings,
  nodeStructure: nodeStructureLoop(nodeStructure),
  presets: true,
  menuItems: [
    DEFAULT_MENU_ITEMS.EDIT,
    DEFAULT_MENU_ITEMS.COPY_STYLE,
    DEFAULT_MENU_ITEMS.PASTE_STYLE,
    DEFAULT_MENU_ITEMS.DELETE,
  ],
  styleTabItems,
  states: [],
  background: {
    types: [BACKGROUND_TYPES_VALUES.GRADIENT, BACKGROUND_TYPES_VALUES.IMAGE],
  },
  ui: {
    menuComponent: TopSettingsMenu,
  },
};
export default {
  name: 'PostLoopComponent',
  extends: Component,
  settings,
  computed: {
    isSinglePost() {
      return true;
    },
    query() {
      return {};
    },
    loopExtraClasses() {
      return ['colibri-single-post-loop'];
    },
  },
};
</script>

<style scoped>
</style>
