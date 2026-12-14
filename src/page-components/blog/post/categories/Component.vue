<template>
  <h-component :class="checkEmpty">
    <hop-shortcode
      :wrap="true"
      :shortcode="shortcode"
      @click="handleLinkClickEvent"/>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';
import { productExcerptDefaultStructure as nodeStructure } from './defaults';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import styledComponents from './styled-components';
import { ComponentMenuItemsConfig } from '@/common/node-structure/settings';

const settings = {
  nodeStructure,
  states: [],
  styledComponents,
  menuItems: ComponentMenuItemsConfig.BASIC_MENU_ITEMS,
};

export default {
  name: 'HopPostCategories',
  components: { HopShortcode, HComponent },
  extends: ComponentBase,
  computed: {
    checkEmpty() {
      let classes = ['h-blog-categories'];
      if (
        this.resolveShortcode('[colibri_post_categories]') === '' ||
        this.resolveShortcode('[colibri_post_categories]') ===
          '[colibri_post_categories]'
      ) {
        if (!this.isPreview) {
          classes.push('empty-customizer');
        } else {
        }
      }
      return classes;
    },
    shortcode() {
      let shortcode = {
        tag: 'colibri_post_categories',
        attrs: {
          named: {
            prefix: this.getLocalProp('prefix'),
          },
        },
      };
      return shortcode;
    },
  },
  methods: {
    handleLinkClickEvent(event) {
      if (!this.isPreview) {
        event.preventDefault();
      }
    },
  },
  settings,
};
</script>
