<template>
  <h-component :class="checkEmptyClasses">
    <div
      v-for="(item,index) in getLocalProp('metadata')"
      v-if="item.check"
      :key="item.id"
      :name="item.id" 
      class="metadata-item">
      <span 
        v-if="item.prefix"
        class="metadata-prefix">{{ item.prefix }}</span>
      <a 
        :href="getHref(item.value)" 
        @click="handleLinkClickEvent">
        <svg-icon 
          v-if="getLocalProp('showIcons')"
          :name="item.icon"/>{{ content(item.value) }}</a>
      <span
        v-if="item.suffix"
        class="metadata-suffix">{{ item.suffix }}</span>
      <span
        v-if="index !== lastChecks"
        class="meta-separator">{{ getLocalProp('separator') }}</span>
    </div>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';
import { productExcerptDefaultStructure as nodeStructure } from './defaults';
import SvgIcon from '@/page-components/common/icon/SvgIcon';
import styledComponents from './styled-components';
import { ComponentMenuItemsConfig } from '@/common/node-structure/settings';

const settings = {
  nodeStructure,
  states: [],
  styledComponents,
  menuItems: ComponentMenuItemsConfig.BASIC_MENU_ITEMS,
};

export default {
  name: 'HopPostMeta',
  components: { HComponent, SvgIcon },
  extends: ComponentBase,
  settings,
  computed: {
    lastChecks() {
      let lastCheck = 0;
      this.getLocalProp('metadata').forEach(function(element, index) {
        if (element.check) {
          lastCheck = index;
        }
      });
      return lastCheck;
    },
    checkEmptyClasses() {
      let bool = false;
      this.getLocalProp('metadata').forEach(function(element) {
        if (element.check) {
          bool = true;
        }
      });
      let classes = ['h-blog-meta'];
      if (!bool) {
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
    getHref(value) {
      return this.resolveShortcode(`[colibri_post_meta_${value}_url]`);
    },
    content(value) {
      if (value === 'date') {
        return this.resolveShortcode(
          `[colibri_post_meta_${value}_content date_format="${this.getLocalProp(
            'dateFormat',
          )}"]`,
        );
      }
      return this.resolveShortcode(`[colibri_post_meta_${value}_content]`);
    },
    handleLinkClickEvent(event) {
      if (!this.isPreview) {
        event.preventDefault();
      }
    },
  },
};
</script>
