<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Background"
        name="background">
        <background-control
          :types="getSetting('background.types')"
          :value="getStyle('background', {})"
          @change="setStyleFromChild('background', $event)"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<script>
import BackgroundControl from '@/components/sidebar/panels/style/BackgroundControl';
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';

export default {
  name: 'FooterBasicStyleUi',
  components: {
    BackgroundControl,
  },
  extends: BasicStyleBasePanel,
  data() {
    return {
      activeName_: 'background',
    };
  },
};
</script>
