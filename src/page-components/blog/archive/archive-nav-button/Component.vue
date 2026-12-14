<template>
  <h-component>
    <hop-shortcode
      :wrap="true"
      :shortcode="shortcode"
      class="archive-nav-button"/>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import { archiveNavButtonDefaultStructure as nodeStructure } from './defaults';
import styledComponents from './styled-components';
import { ComponentMenuItemsConfig } from '@/common/node-structure/settings';

const settings = {
  nodeStructure,
  styledComponents,
  menuItems: ComponentMenuItemsConfig.BASIC_MENU_ITEMS,
};

export default {
  name: 'HopArchiveNavButton',
  components: { HopShortcode, HComponent },
  extends: ComponentBase,
  settings,
  computed: {
    shortcode() {
      let shortcode = {
        tag: 'colibri_archive_nav_button',
        attrs: {
          named: {
            type: this.getLocalProp('type'),
            next_label: this.getLocalProp('nextLabel'),
            prev_label: this.getLocalProp('prevLabel'),
          },
        },
      };
      return shortcode;
    },
  },
};
</script>
