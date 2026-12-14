<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Background"
        name="background">
        <background-control
          :value="getStyle('background', {})"
          v-bind="defaultBackgroundOptions()"
          @change="setStyleFromChild('background', $event)"/>
      </el-collapse-item>

      <el-collapse-item
        title="Border"
        name="border">
        <border
          :value="getStyle('border', {})"
          @change="setStyleFromChild('border', $event)"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import BackgroundControl from '@/components/sidebar/panels/style/BackgroundControl';
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import Border from '@/components/sidebar/panels/style/Border';
import { ProLayoutElementsBackgroundMixin } from '@/common/mixins/pro-background';

export default {
  name: 'RowBasicStyleUi',
  components: {
    BackgroundControl,
    SidebarLayoutControl,
    Border,
  },
  extends: BasicStyleBasePanel,
  mixins: [ProLayoutElementsBackgroundMixin],
  data() {
    return {
      activeName_: 'background',
    };
  },
  methods: {},
};
</script>
