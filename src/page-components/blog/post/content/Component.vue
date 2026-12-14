<template>
  <h-component>
    <hop-shortcode
      :wrap="true"
      :shortcode="shortcode"
      class="colibri-post-content"/>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import { productExcerptDefaultStructure as nodeStructure } from './defaults';
import {
  ComponentMenuItemsConfig,
  STYLE_TAB_ITEMS,
} from '@/common/node-structure/settings';

const styledComponents = [
  {
    value: 'content',
    name: 'content',
    selector: '.colibri-post-content',
    default: true,
  },
];
const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.typographyForContainer,
  STYLE_TAB_ITEMS.textShadow,
  STYLE_TAB_ITEMS.boxShadow,
];

const settings = {
  nodeStructure,
  styledComponents,
  styleTabItems,
  menuItems: ComponentMenuItemsConfig.BASIC_MENU_ITEMS,
};

export default {
  name: 'HopPostContent',
  components: { HopShortcode, HComponent },
  extends: ComponentBase,
  settings,
  computed: {
    shortcode() {
      let shortcode = {
        tag: 'colibri_post_content',
      };
      return shortcode;
    },
  },
};
</script>
