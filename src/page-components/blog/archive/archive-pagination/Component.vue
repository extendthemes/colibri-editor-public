<template>
  <h-component>
    <hop-shortcode
      :wrap="true"
      :shortcode="shortcode"/>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import { archivePaginationDefaultStructure as nodeStructure } from './defaults';
import styledComponents from './styled-components';
import { ComponentMenuItemsConfig } from '@/common/node-structure/settings';

const settings = {
  nodeStructure,
  styledComponents,
  menuItems: ComponentMenuItemsConfig.BASIC_MENU_ITEMS,
};

export default {
  name: 'HopArchivePagination',
  components: { HopShortcode, HComponent },
  extends: ComponentBase,
  settings,
  computed: {
    shortcode() {
      let shortcode = {
        tag: 'colibri_archive_pagination',
      };
      return shortcode;
    },
  },
};
</script>
