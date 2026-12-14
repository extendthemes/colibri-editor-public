<template>
  <h-component class="h-blog-title">
    <hop-shortcode
      :wrap="true"
      :shortcode="shortcode"/>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import { productTitleDefaultStructure as nodeStructure } from './defaults';
import {
  ComponentMenuItemsConfig,
  STYLE_TAB_ITEMS,
} from '@/common/node-structure/settings';

const styledComponents = [
  {
    value: 'title',
    name: 'title',
    selector: 'h1, h2, h3, h4, h5, h6',
    default: true,
    states: ['hover'],
  },
  {
    name: 'container',
    value: '',
    internal: true,
    container: true,
  },
];
const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.typographyForText,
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
  name: 'HopPostTitle',
  components: { HopShortcode, HComponent },
  extends: ComponentBase,
  settings,
  computed: {
    shortcode() {
      let shortcode = {
        tag: 'colibri_post_title',
        attrs: {
          named: {
            heading_type: this.getLocalProp('headingType'),
            classes: ['colibri-word-wrap'].join(' '),
          },
        },
      };
      return shortcode;
    },
  },
};
</script>
