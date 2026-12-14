<template>
  <div>
    <sidebar-layout-control label-spacing="extraLarge">
      <label slot="label">Bounce animation</label>
      <el-switch
        slot="labelRight"
        :value="!!getProp('animation')"
        @change="handleChangeAnimation"/>
    </sidebar-layout-control>
    <slider-with-unit
      :value="getStyle('bottom', {})"
      label="Bottom offset"
      @change="setStyleFromChild('bottom', $event)"/>
    <sidebar-layout-control label-spacing="none">
      <label slot="label">Type</label>
      <select-control-old
        slot="labelRight"
        :value="getProp('type')"
        :items="PROPERTIES.PROPS.TYPE.OPTIONS"
        @change="selectType"/>
    </sidebar-layout-control>
  </div>
</template>
<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarButton from '@/components/controls/SidebarButton';
import { PROPERTIES } from '@/page-components/scroll-to';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SelectControlOld from '@/components/controls/SelectOld';
import ChangeTypeMixin from '@/page-components/scroll-to/mixins/change-type';
export default {
  name: 'DownArrowOptions',
  components: {
    SelectControlOld,
    SidebarButton,
    SliderWithUnit,
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  mixins: [ChangeTypeMixin],
  data() {
    return {
      PROPERTIES,
    };
  },
};
</script>
