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
    </el-collapse>
  </div>
</template>
<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import BackgroundControl from '@/components/sidebar/panels/style/BackgroundControl';
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import HorizontalAlign from '@/components/sidebar/panels/content/HorizontalAlign';
import VerticalAlign from '@/components/sidebar/panels/content/VerticalAlign';
import { ProLayoutElementsBackgroundMixin } from '@/common/mixins/pro-background';

export default {
  name: 'RowBasicStyleUi',
  components: {
    BackgroundControl,
    SidebarLayoutControl,
    HorizontalAlign,
    VerticalAlign,
  },
  extends: BasicStyleBasePanel,
  mixins: [ProLayoutElementsBackgroundMixin],
  data() {
    return {
      activeName_: 'background',
    };
  },
  computed: {
    layoutConfigVerticalAlign() {
      return {
        last: {
          controlSpacing: 'extraLarge',
          labelSpacing: 'medium',
        },
      };
    },
  },
};
</script>
