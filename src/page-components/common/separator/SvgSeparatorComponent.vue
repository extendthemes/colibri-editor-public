<template>
  <div
    :style="svgContainerStyle"
    v-html="svgStringWithStyle"/>
</template>

<script>
import tooCss from 'to-css';
import _ from '@/common/utils/lodash';
export default {
  name: 'SvgSeparatorComponent',
  props: {
    svgContainerStyle: {
      type: Object,
      default() {
        return {};
      },
    },
    svgStyle: {
      type: Object,
      default() {
        return {};
      },
    },
    svgPathStyle: {
      type: Object,
      default() {
        return {};
      },
    },
    svgString: {
      type: String,
      required: true,
    },
    isNegative: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      svgBaseStyle: {},
    };
  },
  computed: {
    svgStringWithStyle() {
      let svgStringWithStyle = this.addSvgStyleToDecodedString(
        this.svgString,
        _.merge({}, this.svgBaseStyle, this.svgStyle),
      );

      return svgStringWithStyle;
    },
  },
  methods: {
    addSvgStyleToDecodedString(svgString, svgStyle) {
      return svgString.replace(/(<svg )/g, `$1 style="${tooCss(svgStyle)}" `);
    },
  },
};
</script>
