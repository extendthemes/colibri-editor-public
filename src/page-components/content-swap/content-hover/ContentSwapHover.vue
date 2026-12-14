<template>
  <h-component
    v-show="show"
    v-bind="containerLinkData"
    :class="outsideContainerClasses"
    data-hover>
    <drop-content-area
      v-sortable="sortableOptions"
      :class="insideContainerClasses"
      :show-empty-placeholder="showEmptyElement">
      <slot/>
    </drop-content-area>

  </h-component>
</template>

<script>
import ComponentContainerBase from '@/page-components/base/ComponentContainerBase';
import HComponent from '@/page-components/base/Component';
import EmptyContainer from '@/page-components/common/containers/EmptyContainer';
import { contentSwapHoverStructure as nodeStructure } from './defaults';
import horizontalAlignConfig from '@/common/node-structure/props/horizontal-align';
import Config, { computeAnimationClass } from '@/page-components/content-swap';
import DropContentArea from '@/page-components/common/containers/DropContentArea';
import _ from '@/common/utils/lodash';
import RestartAnimationMixin from '@/page-components/content-swap/mixins/restart-animation';
import ContentSwapChildMixin from '@/page-components/content-swap/mixins/content-swap-child';
import ContainerLink from '@/page-components/base/mixins/container-link';

const styledComponents = [
  {
    name: 'container',
    value: '',
    default: true,
  },
  {
    name: 'v-space',
    value: 'v-space',
    internal: true,
    selector: '> .h-y-container > *:not(:last-child)',
  },
];

const settings = {
  nodeStructure,
  isLayout: true,
  styledComponents,
};
export default {
  name: 'ContentSwapDefault',
  block: 'content-swap',
  components: {
    DropContentArea,
    HComponent,
    EmptyContainer,
  },
  extends: ComponentContainerBase,
  mixins: [RestartAnimationMixin, ContentSwapChildMixin, ContainerLink],
  props: {
    id: {
      type: [String, Number],
      default: null,
    },
  },
  computed: {
    hasLink() {
      return !!this.getLocalProp('link.value');
    },

    horizontalAlignClasses() {
      let horizontalAlign = this.getPropByMedia('horizontalAlign');

      return horizontalAlignConfig.computeHorizontalAlignClasses(
        horizontalAlign,
      );
    },

    show() {
      if (this.isPreview) {
        return false;
      }
      return this.isHoverState;
    },
    outsideContainerClasses() {
      let classes = [
        'h-content-swap-hover-container',
        'animated',
        this.b('hover'),
        'd-flex',
        'border-radius-inherit',
      ];
      classes = classes.concat(
        this.animationClass,
        this.emptyStateContainerClasses,
        this.horizontalAlignClasses,
        this.restartAnimationClasses,
      );
      if (this.hasLink) {
        classes.push('h-content-swap-hover-container--with-link');
      }

      if (this.isFlipAnimation) {
        classes = classes.concat(['back', 'h-content-swap__overflow']);
      }

      return classes;
    },

    insideContainerClasses() {
      let classes = [];
      if (!this.isEmpty) {
        classes = classes.concat(this.verticalAlign);
      }
      return classes;
    },
  },

  methods: {
    handleLinkClickEvent(event) {
      if (!this.isPreview) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
  },
  settings,
  ui: {
    menuComponent: false,
  },
};
</script>
<style scoped>
.h-content-swap-hover-container {
  z-index: 4;
}
</style>
