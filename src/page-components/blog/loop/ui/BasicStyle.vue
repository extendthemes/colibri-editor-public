<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Post Container"
        name="postContainer">
        <sidebar-layout-control
          :use-separator="true">
          <background-control
            slot="control"
            :types="getSetting('background.types')"
            :value="getStyle('background', {})"
            label-color="Background color"
            @change="setStyleFromChild('background', $event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control :use-separator="true">
          <border
            slot="control"
            :value="getStyle('border', {})"
            @change="setStyleFromChild('border', $event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control
          :use-separator="true">
          <padding
            slot="control"
            :value="getStyle('padding', {})"
            @change="setStyleFromChild('padding', $event)"/>
        </sidebar-layout-control>
        <box-shadow
          :value="getStyle('boxShadow', {})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          @change="setStyleFromChild('boxShadow', $event)"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import BackgroundControl from '@/components/sidebar/panels/style/BackgroundControl';
import Border from '@/components/sidebar/panels/style/Border';
import Padding from '@/components/sidebar/panels/style/Padding';
import BoxShadow from '@/components/sidebar/panels/style/BoxShadow';

export default {
  name: 'ArchiveLoopsBasicStyle',
  components: {
    SidebarLayoutControl,
    BackgroundControl,
    Border,
    Padding,
    BoxShadow,
  },
  extends: BasicStyleBasePanel,
  data() {
    return { activeName_: 'postContainer' };
  },
};
</script>
