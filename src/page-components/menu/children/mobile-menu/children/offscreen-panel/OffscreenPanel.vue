<template>
  <h-component class="d-flex flex-column">
    <div
      v-sortable="sortableOptions"
      :class="headerClasses">
      <slot name="header"/>
    </div>


    <div
      v-sortable="sortableOptions"
      :class="containerClasses">
      <empty-container v-if="showEmptyElement"/>
      <slot/>
    </div>

    <div
      v-sortable="sortableOptions"
      :class="footerClasses">
      <slot name="footer"/>
    </div>

  </h-component>
</template>
<script>
import HComponent from '@/page-components/base/Component';
import ComponentContainerBase from '@/page-components/base/ComponentContainerBase';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import EmptyContainer from '@/page-components/common/containers/EmptyContainer';

export default {
  name: 'OffscreenPanel',
  components: {
    HComponent,
    HopShortcode,
    EmptyContainer,
  },
  extends: ComponentContainerBase,
  computed: {
    headerClasses() {
      let classes = ['offscreen-header'];
      if (this.showEmptyHeader) {
        classes.push('h-ui-empty-state-container');
      }

      return classes;
    },
    footerClasses() {
      let classes = ['offscreen-footer'];
      if (this.showEmptyFooter) {
        classes.push('h-ui-empty-state-container');
      }

      return classes;
    },
    containerClasses() {
      let classes = ['offscreen-content'];

      classes.push(this.emptyStateContainerClasses);

      return classes;
    },
    classes() {
      return ['h-offscreen-panel'];
    },

    showEmptyHeader() {
      return true;
    },

    showEmptyFooter() {
      return true;
    },
  },

  methods: {
    selectElement(event) {
      this.$parent.$parent.selectElement(event);
    },

    mouseoverElement(event) {
      this.$parent.$parent.mouseoverElement(event);
    },
  },
  ui: {
    menuComponent: false,
  },
};
</script>
