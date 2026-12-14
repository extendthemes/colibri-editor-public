<template>
  <sidebar-layout-control
    v-if="getProp('sticky')"
    label-spacing="none">
    <label slot="label">Sticky layout type</label>
    <select-control-old
      slot="labelRight"
      :value="stickyCurrentLayout"
      :items="stickyLayoutOptions"
      @change="handleStickyLayoutChange($event)"/>
  </sidebar-layout-control>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import {
  CComponentNavigation,
  NavLayoutsEnum,
} from '@/page-components/navigation/config';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';
import {
  matchLayout,
  applyLayout,
} from '@/page-components/navigation/layout-helper';

export default {
  name: 'StickyLayoutTypes',
  components: { SelectControlOld, SidebarLayoutControl },
  extends: ContentBasePanel,
  data() {
    return {
      layoutOptions: CComponentNavigation.NavLayoutsOptions,
    };
  },
  computed: {
    stickyCurrentLayout() {
      return matchLayout(this.selection, true);
    },
    stickyLayoutOptions() {
      let result = CComponentNavigation.NavLayoutsStickyOptions;

      if (this.stickyCurrentLayout !== NavLayoutsEnum.CUSTOM) {
        return result.filter(item => {
          return item.value !== NavLayoutsEnum.CUSTOM;
        });
      }

      return result;
    },
  },
  methods: {
    handleStickyLayoutChange(type) {
      if (type === CComponentNavigation.NavLayoutsEnum.CUSTOM) {
        return;
      }

      applyLayout.call(this, type, this.selection, true);
    },
  },
};
</script>
