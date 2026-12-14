<template>
  <h-component :add-classes="false">
    <hop-shortcode
      :shortcode="shortcode"/>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import { postCommentFormDefaultStructure as nodeStructure } from './defaults';
import styledComponents from './styled-components';
import { ComponentMenuItemsConfig } from '@/common/node-structure/settings';

const settings = {
  nodeStructure,
  isLayout: true,
  presets: true,
  styledComponents,
  menuItems: ComponentMenuItemsConfig.BASIC_MENU_ITEMS,
};
export default {
  name: 'PostCommentForm',
  components: { HopShortcode, HComponent },
  extends: ComponentBase,
  settings,
  computed: {
    shortcode() {
      let shortcode = {
        tag: 'colibri_post_comment_form',
        attrs: {
          named: {},
        },
      };
      return shortcode;
    },
  },
  methods: {
    componentInstanceClass(name, type) {
      if (type == 'local') {
        return 'comment-respond-local';
      }
      return 'comment-respond';
    },
  },
};
</script>
