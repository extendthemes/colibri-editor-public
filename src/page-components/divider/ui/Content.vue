<template>
  <div>
    <el-collapse 
      v-model="activeName" 
      :accordion="true">
      <el-collapse-item
        title="Divider Properties"
        name="dividerProperties">
        <sidebar-layout-control label-spacing="large">
          <label slot="label">Divider type</label>
          <select-control-old
            slot="labelRight"
            :value="getProp('type')"
            :items="divider.typeControl"
            @change="setProp('type', $event);setWidth($event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control 
          v-if="getProp('type')==='icon'" 
          label-spacing="large">
          <label slot="label">Icon</label>
          <icon-picker
            slot="control"
            :value="getLocalProp(`iconName`)"
            @change="setLocalProp(`iconName`, $event)"/>
        </sidebar-layout-control>
        <text-align-ui-wrapper
          :layout-config="{last: {controlSpacing: 'none'}}"
          :options="{styledComponent:''}"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import divider from '../index';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';
import borderConfig from '@/common/node-structure/styles/border';
import HorizontalAlign from '@/components/sidebar/panels/content/HorizontalAlign';
import IconPicker from '@/components/controls/IconPicker';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';

export default {
  name: 'DividerUi',
  components: {
    TextAlignUiWrapper,
    SidebarLayoutControl,
    SelectControlOld,
    HorizontalAlign,
    IconPicker,
  },
  extends: ContentBasePanel,
  data() {
    return {
      divider,
      activeName_: 'dividerProperties',
      borderConfig,
    };
  },
  methods: {
    setWidth($event) {
      let width = this.getStyle('width', {}, { styledComponent: 'line' });
      if ($event === 'icon') {
        width.value = Math.round(width.value / 2);
        this.setStyle('width', width, { styledComponent: 'line' });
      } else {
        width.value = Math.round(width.value * 2);
        this.setStyle('width', width, { styledComponent: 'line' });
      }
    },
  },
};
</script>
