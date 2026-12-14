<template>
  <div class="icon-container">
    <svgIcon
      v-if="type === 'svg'"
      :svg-id="name"
      :svg="svgProps.svg"/>
    <component
      v-if="type === 'font'"
      :is="componentName"
      v-bind="fontProps"/>
  </div>
</template>

<script>
import FontIconLigature from './font-icon/FontIconLigature';
import FontIconWithClassAndPrefix from './font-icon/FontIconWithClassAndPrefix';
import SvgIcon from '../../../common/components/SvgIcon';
import FontIconFallback from './font-icon/FontIconFallback';
import { SVG_ICON, FONT_ICONS_CONFIG } from '@/store/constants';
import _ from '@/common/utils/lodash';
import { getIconShortcode } from '@/common/utils/icons';


export default {
  name: 'IconContainer',
  components: {
    FontIconLigature,
    FontIconWithClassAndPrefix,
    SvgIcon,
    FontIconFallback,
  },
  props: {
    type: {
      type: String,
      required: false,
      default: 'svg',
    },
    name: {
      type: String,
      required: true,
      default: '',
    },
  },
  computed: {
    fontIconsConfig() {
      return this.$store.getters[`site/${FONT_ICONS_CONFIG}`];
    },
    iconFamily() {
      return this.name.split('/')[0];
    },
    iconId() {
      return this.name.split('/')[1];
    },
    componentName() {
      let fontIconTypes = this.fontIconsConfig.fontIconTypes;
      switch (this.type) {
        case 'font':
          return _.get(
            fontIconTypes,
            `[${this.iconFamily}].componentName`,
            'font-icon-fallback',
          );
      }
    },
    componentProps() {
      switch (this.type) {
        case 'svg':
          return {
            svg: this.iconSvg,
          };
        case 'font':
          return this.getFontComponentProps();
        default:
          return 'icon option not available';
      }
    },

    svgProps() {
      return {
        svg: this.iconSvg,
      };
    },

    fontProps() {
      return this.getFontComponentProps();
    },

    iconSvg() {
      let icon = '';
      if (this.type === 'svg') {
        icon = _.get(this.icons, this.name, getIconShortcode(this.name));
      }
      return icon;
    },

    icons() {
      return this.$store.getters['site/ALL_SVG_ICONS'];
    },
  },

  methods: {
    getFontComponentProps() {
      let currentFont = this.fontIconsConfig.fontIconTypes[this.iconFamily];
      let fontIconComponentsType = this.fontIconsConfig.fontIconComponentsType;

      if (!currentFont) {
        return {
          value: 'The font for this icon is not available',
        };
      }
      switch (currentFont.componentName) {
        case fontIconComponentsType.fontsIconsWIthClassAndPrefix:
          return {
            prefix: currentFont.prefix,
            iconId: this.iconId,
          };
        case fontIconComponentsType.fontIconWithLigature:
          return {
            className: currentFont.className,
            iconId: this.iconId,
          };
        default:
          return {};
      }
    },
  },
};
</script>
<style scoped>
.icon-container {
  display: inline-block;
}
</style>
