<template>
  <h-component
    :container="false"
    class="page-title">
    <h-component
      :container="true"
      class="h-page-title__outer"
      name="outer">
      <hop-shortcode
        :wrap="true"
        :shortcode="shortcode"/>
    </h-component>
  </h-component>
</template>

<script>
import ComponentBase from '@/page-components/base/ComponentBase';
import HComponent from '@/page-components/base/Component';
import { pageTitleDefaultStructure as nodeStructure } from './defaults';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.typographyForText,
];
const styledComponents = [
  {
    value: '',
    selector: 'h1, h2, h3, h4, h5, h6',
    default: true,
  },
  {
    value: 'outer',
    name: 'outer',
    container: true,
    internal: true,
    selector: '.h-page-title__outer',
  },
];
const settings = {
  styleTabItems,
  styledComponents,
  nodeStructure,
};

export default {
  name: 'PageTitle',
  components: {
    HComponent,
    HopShortcode,
  },
  extends: ComponentBase,
  computed: {
    shortcode() {
      let dummy = this.getSiteGlobal('titles');
      let pageTitle = {
        tag: 'colibri_page_title',
        attrs: {
          named: {
            tag: this.getLocalProp('tag'),
          },
        },
      };
      return pageTitle;
    },
  },
  settings,
};
</script>
