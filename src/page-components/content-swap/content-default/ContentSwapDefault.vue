<template>
  <h-component
    :class="outsideContainerClasses"
    data-normal>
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
import { contentSwapDefaultStructure as nodeStructure } from './defaults';

import DropContentArea from '@/page-components/common/containers/DropContentArea';
import Config from '@/page-components/content-swap';

import RestartAnimationMixin from '@/page-components/content-swap/mixins/restart-animation';
import ContentSwapChildMixin from '@/page-components/content-swap/mixins/content-swap-child';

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
    HComponent,
    EmptyContainer,
    DropContentArea,
  },
  extends: ComponentContainerBase,
  mixins: [RestartAnimationMixin, ContentSwapChildMixin],
  props: {
    id: {
      type: [String, Number],
      default: null,
    },
  },
  computed: {
    outsideContainerClasses() {
      let classes = [
        this.b('normal'),
        'd-flex',
        'border-radius-inherit',
      ];
      classes = classes.concat(
        this.emptyStateContainerClasses,
        this.customFlipAnimationsClasses,
        this.restartAnimationClasses,
      );

      return classes;
    },
    customFlipAnimationsClasses() {
      let classes = [];
      if (this.isFlipAnimation) {
        let CUSTOM_FLIP_ANIMATION_COMPANION_PER_TYPE =
          Config.CUSTOM_FLIP_ANIMATION_COMPANION_PER_TYPE;
        let animationClass =
          CUSTOM_FLIP_ANIMATION_COMPANION_PER_TYPE[this.animationClass];
        if (this.isHoverState && !this.isPreview) {
          classes = classes.concat(['animated', 'front', animationClass]);
        }

        if (this.isPreview) {
          classes = classes.concat(['animated', 'front']);
        }

      } else {
        classes.push('hide-animation');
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
  settings,
  ui: {
    menuComponent: false,
  },
};
</script>
