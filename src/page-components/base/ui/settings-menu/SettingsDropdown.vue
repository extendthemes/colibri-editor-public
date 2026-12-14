<template>
  <span class="settings-dropdown d-inline-flex">
    <span
      v-for="(item, index) in menuItems"
      :key="item.type"
      :style="itemStyle"
      :title="item.label"
      :class="getItemClasses(item, index, menuItems)"
      :data-type="item.type"
      :tooltip="item.label">
      <svgicon
        :width="svgSize"
        :height="svgSize"
        :name="item.icon"/>
    </span>



  </span>
</template>

<script>
import _ from '@/common/utils/lodash';
import { findVueParent } from '@/common/utils';
import '@/components/page-frame/overlays/Overlays';
import { getPreviewElementByModelId } from '@/common/utils/dom';
export default {
  name: 'SettingsDropdown',
  props: {
    icon: {
      type: String,
      default: '',
    },
    node: {
      type: Object,
      default() {
        return {};
      },
    },
    items: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      svgSize: '11',
      hovered: false,
      itemStyle: {
      },
    };
  },

  computed: {
    menuItems() {
      let items = [
        this.items.before ? { ...this.items.before, type: 'before' } : null,
        this.items.main ? { ...this.items.main, type: 'main' } : null,
        this.items.after ? { ...this.items.after, type: 'after' } : null,
      ];
      return _.filter(items, _.identity);
    },
    model() {
      return _.get(this.node, 'model', {});
    },
  },
  mounted() {
    let self = this;
    jQuery(this.$el)
      .find('.h-component-menu-option')
      .click(event => {
        self.setParentComponent(event);
        let type = event.currentTarget.getAttribute('data-type');
        let action = _.get(self.items, [type, 'action'], null);
        if (action) {
          action();
        }
      });
  },

  methods: {
    getItemClasses(item, index, items) {
      return this.getButtonBaseClasses(index, items.length, item).concat(
        item.classes,
      );
    },
    getButtonBaseClasses(index, total, item) {
      let extra = index === 0 ? 'first' : index == total - 1 ? 'last' : '';
      return [
        `h-component-menu-option`,
        `h-component-menu-option--${item.type}`,
        extra ? `h-component-menu-option--${extra}` : '',
      ];
    },
    setParentComponent(event) {
      let modelId = jQuery(event.currentTarget)
        .parents('[node-id]')
        .attr('node-id');

      let previewNode = getPreviewElementByModelId(modelId);
      let vNode = findVueParent(previewNode);

      this.$parent.node = vNode.__vue__;
    },
  },
};
</script>

<style scoped>
.h-ui-dropdown-menu {
  z-index: 9999999 !important;
  margin-top: 0px !important;
}
.h-ui-dropdown-menu[x-placement^='top'] {
  margin-bottom: 0px;
}
</style>
