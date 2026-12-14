<template>
  <div
    :style="containerComputedStyle"
    :class="containerClasses">
    <div class="h-row no-gutters">
      <div class="h-col-12">
        <slot/>
      </div>
    </div>
  </div>
</template>
<script>
import spacingConfig from './config/spacing';
import _ from '@/common/utils/lodash';

export default {
  name: 'SidebarLayoutContainer',
  props: {
    topSpacing: {
      type: String,
      default: 'none',
    },
    bottomSpacing: {
      type: String,
      default: 'none',
    },
    useHorizontalPadding: {
      type: Boolean,
      default: true,
    },
  },
  computed: {
    containerComputedStyle() {
      let style = {};

      style = {
        ...style,
        ...this.getSpacing(),
      };

      return style;
    },
    containerClasses() {
      let classes = ['h-container-fluid', 'sidebar-layout-container'];
      if (!this.useHorizontalPadding) {
        classes.push('sidebar-no-horizontal-padding');
      }

      return classes;
    },
  },
  methods: {
    getSpacing() {
      let topSpacing = _.get(spacingConfig, this.$props.topSpacing);
      let bottomSpacing = _.get(spacingConfig, this.$props.bottomSpacing);
      let style = {
        paddingTop: `${topSpacing}px`,
        paddingBottom: `${bottomSpacing}px`,
      };
      return style;
    },
  },
};
</script>
<style>
</style>
