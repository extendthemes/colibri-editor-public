<template>
  <h-component>
    <hop-shortcode
      :class="containerClasses"
      :shortcode="shortcode"
      @click="handleLinkClickEvent">
      <div
        slot="empty"
        class="comments-disabled">This post has its comments disabled.
      </div>
    </hop-shortcode>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import { postCommentsDefaultStructure as nodeStructure } from './defaults';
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
  name: 'PostComments',
  components: { HopShortcode, HComponent },
  extends: ComponentBase,
  settings,
  computed: {
    containerClasses() {
      let classes = ['blog-post-comments'];
      if (!this.isPreview) {
        classes.push('blog-post-comments-block-link');
      }
      return classes;
    },
    shortcode() {
      let shortcode = {
        tag: 'colibri_post_comments',
        attrs: {
          named: {
            none: this.getLocalProp('noneTitle'),
            one: this.getLocalProp('oneTitle'),
            multiple: this.getLocalProp('multipleTitle'),
            disabled: this.getLocalProp('disabledTitle'),
            avatar_size: this.getLocalProp('avatarSize'),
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
};
</script>
<style lang="scss" scoped>
</style>
