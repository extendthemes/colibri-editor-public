<template>
  <h-component :class="clasesesContainer">
    <hop-shortcode
      :wrap="true"
      :shortcode="shortcode"/>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import { navButtonDefaultStructure as nodeStructure } from './defaults';
import styledComponents from './styled-components';
import { ComponentMenuItemsConfig } from '@/common/node-structure/settings';

const settings = {
  nodeStructure,
  styledComponents,
  menuItems: ComponentMenuItemsConfig.BASIC_MENU_ITEMS,
};

export default {
  name: 'HopNavButton',
  components: { HopShortcode, HComponent },
  extends: ComponentBase,
  settings,
  computed: {
    clasesesContainer() {
      let classes = ['post-nav-button'];
      if (!this.getLocalProp('showPostTitle')) {
        classes.push('hide-title');
      }
      return classes;
    },
    shortcode() {
      let shortcode = {
        tag: 'colibri_post_nav_button',
        attrs: {
          named: {
            type: this.getLocalProp('type'),
            prev_post: this.getLocalProp('prevLabel'),
            next_post: this.getLocalProp('nextLabel'),
            show_title: this.getLocalProp('showPostTitle'),
            title_length: this.getLocalProp('postTitleLength'),
          },
        },
      };
      return shortcode;
    },
  },
};
</script>
