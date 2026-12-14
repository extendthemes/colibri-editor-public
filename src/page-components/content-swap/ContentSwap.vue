<template>
  <h-component
    :class="containerClasses"
    :data-disabled="!isPreview"
    data-colibri-component="content-swap">
    <div :class="slotParentClasses">
      <slot/>
    </div>
  </h-component>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import { contentSwapStructure as nodeStructure } from './defaults';
import ContentSwapDefault from './content-default/ContentSwapDefault';
import {
  STYLE_TAB_ITEMS,
  COMPONENT_STYLE_REFS_GETTERS,
} from '@/common/node-structure/settings';
import Config, { computeAnimationClass } from './index';
const STATE_TYPE_VALUES = Config.stateTypeValues;

let styledComponents = [
  {
    name: 'container',
    value: '',
    container: true,

  },
  {
    name: 'normal',
    value: 'normal',
    selector: '.h-content-swap__normal',
    default: true,
  },
  {
    name: 'hover',
    value: 'hover',
    selector: '.h-content-swap__hover',
  },
];
const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.boxShadow,
  STYLE_TAB_ITEMS.typographyForContainer,
];
const settings = {
  presets: true,
  states: [],
  nodeStructure,
  styledComponents,
  styleTabItems,
  ...COMPONENT_STYLE_REFS_GETTERS.WITH_CHILDREN,
};
export default {
  name: 'ContentSwap',
  components: {
    HComponent,
    ContentSwapDefault,
  },
  extends: ComponentBase,
  data() {
    return {
    };
  },
  computed: {
    componentExport() {
      let options = {
        hoverEffect: this.hoverEffect,
      };
      return options;
    },
    slotParentClasses() {
      let classes = ['d-flex', 'position-relative', 'border-radius-inherit'];

      let CUSTOM_FLIP_ANIMATIONS = Config.CUSTOM_FLIP_ANIMATIONS;
      if (CUSTOM_FLIP_ANIMATIONS.includes(this.hoverEffect)) {
        classes.push('flipper');
      } else {
        classes.push('h-content-swap__overflow');
      }

      return classes;
    },
    sessionState() {
      return this.getSessionProp('state', STATE_TYPE_VALUES.NORMAL);
    },
    hoverEffect() {
      return computeAnimationClass(this.getProp('hover.effect'));
    },
    customFlipAnimationClasses() {
      let classes = [];

      let CUSTOM_FLIP_ANIMATIONS = Config.CUSTOM_FLIP_ANIMATIONS;
      if (CUSTOM_FLIP_ANIMATIONS.includes(this.hoverEffect)) {
        classes.push('flip-container');

        let CUSTOM_FLIP_ANIMATIONS_PER_TYPE =
          Config.CUSTOM_FLIP_ANIMATIONS_PER_TYPE;
        if (this.hoverEffect === CUSTOM_FLIP_ANIMATIONS_PER_TYPE.Y) {
          classes.push('vertical');
        }

        if (!this.isPreview) {
          classes.push('in-customizer');
        }
      }
      return classes;
    },
    containerClasses() {
      let classes = ['content-swap'];
      classes = classes.concat(this.customFlipAnimationClasses);

      return classes;
    },
  },
  watch: {
    styledComponent(newStyleComponent, oldStyleComponent) {
      if (newStyleComponent !== oldStyleComponent) {
        switch (newStyleComponent) {
          case 'normal':
            if (this.sessionState === STATE_TYPE_VALUES.HOVER) {
              this.setSessionProp('state', STATE_TYPE_VALUES.NORMAL);
            }
            break;
          case 'hover':
            if (this.sessionState === STATE_TYPE_VALUES.NORMAL) {
              this.setSessionProp('state', STATE_TYPE_VALUES.HOVER);
            }
            break;
        }
      }
    },
  },

  settings,
};
</script>
