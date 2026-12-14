<template>
  <h-component :class="containerClasses">
    <separator
      :value="getStyle('separatorTop',{})"
      position="top"/>
    <separator
      :value="getStyle('separatorBottom',{})"
      position="bottom"/>

    <div
      v-sortable="options"
      :class="sectionContentClasses">

      <slot
        v-if="getProp('showHeader')"
        name="header"/>
      <slot/>
    </div>
    <div v-if="showDownArrow">
      <slot name="downArrow"/>
    </div>
  </h-component>
</template>

<script>
import DragAndDrop from '../section/mixins/drag-and-drop';
import UiMixin from '../section/mixins/ui';
import Separator from '../common/separator/Separator';
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import { sectionConfig } from '@/page-components/section/data/config';
import verticalAlignConfig from '@/common/node-structure/props/vertical-align';
import PropertyList from '@/page-components/common/mixins/property-list';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { defaultStructure } from '@/page-components/hero-section/data/defaults';
import { DELETE_NODE } from '@/store/constants';
import menuItems from './data/settings/menu-items';
import SectionMenu from '@/page-components/base/ui/settings-menu/SectionMenu';
import styledComponents from '@/page-components/hero-section/styled-components';
import FeaturedImageBgMixin from '@/page-components/common/background/mixins/featured-image-bg';

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.shapeDividers,
  STYLE_TAB_ITEMS.typographyForContainer,
  STYLE_TAB_ITEMS.boxShadow,
];
let settings = {
  isLayout: true,
  background: {
    types: ['none', 'image', 'gradient', 'video', 'slideshow'],
    image: {
      showParallax: true,
      featuredImage: {
        show: true,
      },
    },
    showOverlayOptions: true,
  },
  styleTabItems,
  nodeStructure: defaultStructure,
  menuItems,
  styledComponents,
};

export default {
  name: 'HopSection',
  components: {
    HComponent,
    Separator,
  },
  extends: ComponentBase,
  mixins: [PropertyList, DragAndDrop, UiMixin, FeaturedImageBgMixin],
  data() {
    return {
    };
  },
  computed: {
    containerClasses() {
      let classes = ['h-section', 'h-hero'];

      classes = classes.concat(this.featuredImgBgClasses);

      return classes;
    },
    showDownArrow() {
      return this.getProp('downArrow.enabled');
    },
    classes() {
      let classes = ['d-flex'];

      let verticalAlignClasses = this.getVerticalAlignClasses();
      classes = classes.concat(verticalAlignClasses);

      return classes;
    },

    sectionContentClasses() {
      let classes = ['h-section-grid-container', 'h-navigation-padding'];
      switch (this.getValue('width')) {
        case 'full-width':
          classes.push('h-section-fluid-container');
          break;
        case 'boxed':
          classes.push('h-section-boxed-container');
          break;
      }
      return classes;
    },
    numberOfChildren() {
      return this.model.children.length;
    },
    downArrowSlotNrChildren() {
      return _.get(this.model, 'slots.downArrow.length', 0);
    },
  },
  watch: {
    numberOfChildren(newValue) {
      if (newValue === '0' || newValue === 0) {
        this.$store.dispatch(`page/${DELETE_NODE}`, {
          id: this.model.id,
        });
      }
    },
    downArrowSlotNrChildren(value) {
      if (Number(value) === 0) {
        if (this.getProp('downArrow.enabled')) {
          this.setProp('downArrow.enabled', false);
        }
      }
    },
  },
  methods: {
    getVerticalAlignClasses() {
      let verticalAlignByMedia = this.getPropByMedia('verticalAlign');

      let verticalAlignClasses = verticalAlignConfig.computeVerticalAlignClasses(
        verticalAlignByMedia,
      );

      return verticalAlignClasses;
    },
  },
  ui: {
    menuComponent: SectionMenu,
  },
  settings,
};
</script>


<style scoped="scoped">
</style>
