<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Archive nav button properties"
      name="archiveNavButtonProperties">

      <sidebar-layout-control
        label-spacing="large">
        <label slot="label">Button action</label>
        <select-control-old
          slot="labelRight"
          :value="getLocalProp('type')"
          :items="archiveNavButtonConfig.typeButtonOptions"
          @change="setLocalProp('type',$event)"/>
      </sidebar-layout-control>


      <sidebar-layout-control v-if="getLocalProp('type')!=='next'">
        <label slot="label">Button label back</label>
        <el-input
          slot="control"
          :value="getLocalProp('prevLabel')"
          type="input"
          @input="setLocalProp('prevLabel',$event)"/>
      </sidebar-layout-control>

      <sidebar-layout-control v-if="getLocalProp('type')==='next'">>
        <label slot="label">Button label next</label>
        <el-input
          slot="control"
          :value="getLocalProp('nextLabel')"
          type="input"
          @input="setLocalProp('nextLabel',$event)"/>
      </sidebar-layout-control>

      <text-align-ui-wrapper
        :layout-config="{last:{controlSpacing:'none'}}"
        :options="{styledComponent:'containerNav'}"/>


    </el-collapse-item>
  </el-collapse>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import archiveNavButtonConfig from '../index';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import SelectControlOld from '@/components/controls/SelectOld';

export default {
  name: 'ArchiveNavButtonContent',
  components: {
    SidebarLayoutControl,
    TextAlignUiWrapper,
    SelectControlOld,
  },
  extends: ContentBasePanel,
  data() {
    return {
      archiveNavButtonConfig,
      activeName_: 'archiveNavButtonProperties',
    };
  },
};
</script>
