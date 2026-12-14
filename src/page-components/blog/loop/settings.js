import { loopDefaultStructure as nodeStructure } from './data/defaults';
import { RowSettings } from '@/page-components/row/data/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';

import {
  ComponentMenuItemsConfig,
  STYLE_TAB_ITEMS,
} from '@/common/node-structure/settings';
import { styledComponents } from '@/page-components/blog/loop/styled-components';
import Vue from 'vue';
import LoopSettingsMenu from '@/page-components/blog/loop/ui/LoopSettingsMenu';

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.boxShadow,
  STYLE_TAB_ITEMS.typographyForText,
];

const LoopSettings = {
  ...RowSettings,
  nodeStructure,
  styleTabItems,
  presets: true,
  isRowBased: true,
  styledComponents,
  states: ['hover'],
  background: {
    types: [BACKGROUND_TYPES_VALUES.GRADIENT, BACKGROUND_TYPES_VALUES.IMAGE],
  },
  menuItems: ComponentMenuItemsConfig.BASIC_MENU_ITEMS,
  ui: {
    menuComponent: LoopSettingsMenu,
  },
};

export { LoopSettings };
