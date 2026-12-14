<template>
  <span
    :class="mappedClasses['outer']"
    :root="false">
    <h-component
      :class="mappedClasses['root']"
      v-bind="linkAttributes"
      h-use-smooth-scroll="true"
      tag="a"
      @click="handleLinkClickEvent">
      <svg-icon
        v-if="getProp('iconPosition')==='before'&&getProp('showIcon') &&getLocalProp('iconName')!==''"
        :class="mappedClasses['icon']"
        :name="getLocalProp('iconName')"
        :type="getLocalProp('iconType')"/>

      <slot>
        <span v-html="text"/>
      </slot>

      <svg-icon
        v-if="getProp('iconPosition')==='after'&&getProp('showIcon')&&getLocalProp('iconName')!==''"
        :class="mappedClasses['icon']"
        :name="getLocalProp('iconName')"
        :type="getLocalProp('iconType')"/>
    </h-component>
  </span>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import linkConfig from '@/page-components/link/index';
import LinkWrapper from '@/page-components/common/LinkWrapper';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { linkDefaultStructure } from '@/page-components/link/data/defaults';
import styledComponents from './styled-components';
import IconContainer from '@/page-components/common/icon/IconContainer';
import SvgIcon from '@/page-components/common/icon/SvgIcon';
import menuItems from '@/page-components/link/data/settings/menu-items';
import { preserveTextWhiteSpace } from '@/common/utils';

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.typography,
];

const settings = {
  states: ['hover', 'visited'],
  styledComponents,
  styleTabItems,
  nodeStructure: linkDefaultStructure,
  menuItems,
  overlay: { selector: '.h-link' },
};

export default {
  name: 'Link',
  block: 'link',
  components: {
    SvgIcon,
    HComponent,
    LinkWrapper,
    IconContainer,
  },
  extends: ComponentBase,
  data() {
    return {
    };
  },
  computed: {
    text() {
      let text = this.getLocalProp('text');
      if (this.getLocalProp('preserveSpace.text')) {
        return preserveTextWhiteSpace(text);
      }
      return text;
    },
    mappedClasses() {
      return {
        outer: [
          this.b('outer'),
          this.styledComponentGeneratedClasses('outer'),
          'd-inline-flex',
        ],
        root: ['d-flex', 'w-100', 'align-items-center', this.b()],
        icon: [this.b('icon'), this.styledComponentGeneratedClasses('icon')],
      };
    },
  },
  methods: {
    handleLinkClickEvent(event) {
      if (!this.isPreview) {
        event.preventDefault();
      }
    },
  },
  settings,
};
</script>
