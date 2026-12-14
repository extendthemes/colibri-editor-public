<template>
  <svg-separator-component
    v-if="getValue('enabled', false)"
    :svg-string="svgString"
    :svg-style="svgStyle"
    :svg-container-style="separatorStyle"
    class="h-separator"/>
</template>

<script>
import _ from '@/common/utils/lodash';
import SvgSeparatorComponent from '@/page-components/common/separator/SvgSeparatorComponent';
import Separator from '@/common/node-structure/props/separator';
import svgSeparators from '@/assets/separators/svg-separators';
import { evaluate } from '@/common/string-variables';

export default {
  name: 'Separator',
  components: {
    SvgSeparatorComponent,
  },
  props: {
    value: {
      type: Object,
      default() {
        return {};
      },
    },
    position: {
      type: String,
      default: 'top',
    },
  },
  data() {
    return {
      typeSettings: Separator.typeSettings,
      svgSeparators,
    };
  },

  computed: {
    val() {
      return _.merge({}, Separator.default, this.value);
    },
    currentTypeSettings() {
      let type = this.getValue('type');
      return this.typeSettings[type];
    },
    separatorPositionStyle() {
      let style = {};
      let position = '0px';
      let offset = this.currentTypeSettings.offset;
      if (offset) {
        position = `calc( ${position} + ${offset})`;
      }
      style[this.position] = position;

      return style;
    },
    separatorStyle() {
      let style = {
        height: `${this.getValue('height.value')}${this.getValue(
          'height.unit',
        )}`,
      };
      style = _.merge(style, this.separatorPositionStyle);

      if (!this.getValue('overlap')) {
        style['position'] = 'relative';
      }

      return style;
    },

    svgStyle() {
      let style = {
        fill: evaluate(this.getValue('color')),
      };
      switch (this.position) {
        case 'top':
          if (this.getValue('negative') && this.currentTypeCanBeNegative) {
            style['transform'] = 'rotateX(180deg)';
          }
          break;
        case 'bottom':
          if (!(this.getValue('negative') && this.currentTypeCanBeNegative)) {
            style['transform'] = 'rotateX(180deg)';
          }
          break;
      }

      return style;
    },
    svgString() {
      if (
        this.getValue('negative') === true &&
        this.typeSettings[this.getValue('type')].hasNegative
      ) {
        return this.svgSeparators[`${this.getValue('type')}-negative`];
      }

      return this.svgSeparators[this.getValue('type')];
    },
    currentTypeCanBeNegative() {
      return this.typeSettings[this.getValue('type')].hasNegative;
    },
  },
  methods: {
    getValue(path, defaultValue = false) {
      return _.get(this.val, path, defaultValue);
    },
  },
};
</script>
