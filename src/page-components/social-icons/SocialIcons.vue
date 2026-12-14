<template>
  <h-component>
    <div :class="iconBigContainerClasses">
      <div
        v-for="(item,index) in iconsList"
        :key="index"
        class="social-icon-container d-inline-flex">
        <link-wrapper
          v-bind="getLinkAttrs(index)"
          @click="handleLinkClickEvent">
          <icon-container
            :name="getLocalProp('icons')[index].name"
            :type="getLocalProp('icons')[index].type"
            :style="iconColor(index)"
            class="h-social-icon h-global-transition"/>
        </link-wrapper>
      </div>
    </div>
  </h-component>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import IconContainer from '../common/icon/IconContainer';
import LinkWrapper from '@/page-components/common/LinkWrapper';
import socialIcons from '@/page-components/social-icons/index';
import { getLinkAttributes } from '@/common/node-structure/props/link-control';
import horizontalAlignConfig from '@/common/node-structure/props/horizontal-align';
import { socialIconsListDefaultStructure } from '@/page-components/social-icons/data/defaults';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.boxShadow,
];
const settings = {
  styledComponents: [
    {
      name: 'icon',
      value: 'icon',
      selector: '.social-icon-container',
      states: ['hover'],
    },
    {
      name: 'list',
      value: '',
      default: true,
    },
    {
      name: 'icon-content',
      value: 'icon-content',
      selector: '.icon-container',
      internal: true,
    },
  ],
  nodeStructure: socialIconsListDefaultStructure,
  styleTabItems,
  presets: true,
};

export default {
  name: 'HopSocialIcons',
  block: 'social-icons',
  components: {
    HComponent,
    LinkWrapper,
    IconContainer,
  },
  extends: ComponentBase,
  data() {
    return {
      objectColorIcons: socialIcons.objectColorIcons,
    };
  },
  computed: {
    iconsList() {
      let array = this.getLocalProp('icons');
      return array;
    },
    iconBigContainerClasses() {
      let baseClasses = ['d-flex', 'flex-wrap', this.b()];
      let classes = [];

      classes = classes.concat(baseClasses, this.horizontalAlignClasses);

      return classes;
    },
    horizontalAlignClasses() {
      let alignByMediaWithDefaults = this.getPropByMedia('horizontalAlign');

      let horizontalAlignClasses = horizontalAlignConfig.computeHorizontalAlignClasses(
        alignByMediaWithDefaults,
      );

      return horizontalAlignClasses;
    },
    numberOfItems() {
      return _.get(this.iconsList, 'length');
    },
  },
  watch: {
    numberOfItems(value) {
      if (value === 0) {
        this.delete();
      }
    },
  },
  methods: {
    iconColor(index) {
      if (this.getProp('colorType') === 'official') {
        let name = this.getLocalProp(`icons[${index}].name`);
        for (let j = 0; j < this.objectColorIcons.length; j++) {
          if (name.includes(this.objectColorIcons[j].name)) {
            return {
              fill: this.objectColorIcons[j].color,
            };
          }
        }
        return {
          fill: 'rgb(0, 0, 0)',
        };
      }
      return;
    },
    handleLinkClickEvent(event) {
      if (!this.isPreview) {
        event.preventDefault();
      }
    },
    getLinkAttrs(index) {
      let linkObject = this.getLocalProp(`icons[${index}].link`);
      return getLinkAttributes.call(this, linkObject);
    },
  },
  settings,
};
</script>
