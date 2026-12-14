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
import { productTagsDefaultStructure as nodeStructure } from './defaults';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import styledComponents from './styled-components';
import { ComponentMenuItemsConfig } from '@/common/node-structure/settings';

const settings = {
  states: [],
  nodeStructure,
  styledComponents,
  menuItems: ComponentMenuItemsConfig.BASIC_MENU_ITEMS,
};

export default {
  name: 'HopPostTags',
  components: { HopShortcode, HComponent },
  extends: ComponentBase,
  settings,
  computed: {
    shortcode() {
      let shortcode = {
        tag: 'colibri_post_tags',
        attrs: {
          named: {
            prefix: this.getLocalProp('prefix'),
          },
        },
      };
      return shortcode;
    },
    checkEmpty() {
      let classes = ['h-blog-tags'];
      if (
        this.resolveShortcode('[colibri_post_tags]') === '' ||
        this.resolveShortcode('[colibri_post_tags]') === '[colibri_post_tags]'
      ) {
        if (!this.isPreview) {
          classes.push('empty-customizer');
        } else {
          classes.push('empty-preview');
        }
      }
      return classes;
    },
  },
  methods: {
    handleLinkClickEvent(event) {
      if (!this.isPreview) {
        event.preventDefault();
      }
    },
  },
};
</script>
