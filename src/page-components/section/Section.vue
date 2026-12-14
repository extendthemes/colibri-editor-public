<template>
  <h-component
    :class="containerClasses"
    data-colibri-component="section">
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


  </h-component>
</template>

<script>
import DragAndDrop from './mixins/drag-and-drop';
import UiMixin from './mixins/ui';
import Separator from '../common/separator/Separator';
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import _ from '@/common/utils/lodash';
import verticalAlignConfig from '@/common/node-structure/props/vertical-align';
import PropertyList from '@/page-components/common/mixins/property-list';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { defaultStructure } from '@/page-components/section/data/defaults';
import { DELETE_NODE } from '@/store/constants';
import menuItems from './data/settings/menu-items';
import styledComponents from './styled-components';
import SectionMenu from '@/page-components/base/ui/settings-menu/SectionMenu';
import FeaturedImageBgMixin from '@/page-components/common/background/mixins/featured-image-bg';

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.shapeDividers,
  STYLE_TAB_ITEMS.typographyForContainer,
  STYLE_TAB_ITEMS.boxShadow,
  STYLE_TAB_ITEMS.transform,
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
  styledComponents,
  nodeStructure: defaultStructure,
  menuItems,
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
    return {};
  },
  computed: {
    classes() {
      let classes = ['d-flex'];

      let verticalAlignClasses = this.getVerticalAlignClasses();
      classes = classes.concat(verticalAlignClasses);

      return classes;
    },
    containerClasses() {
      let classes = ['h-section', 'h-section-global-spacing'];

      classes = classes.concat(this.featuredImgBgClasses);

      return classes;
    },
    sectionContentClasses() {
      let classes = ['h-section-grid-container'];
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
    numberOfHeaderChildren() {
      return _.get(this.model, 'slots.header.length', null);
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
    numberOfHeaderChildren(newValue) {
      if (newValue === '0' || newValue === 0) {
        if (this.getProp('showHeader')) {
          this.setProp('showHeader', false);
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
