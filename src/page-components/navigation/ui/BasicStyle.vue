<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Background"
        name="background">
        <available-in-pro :include="['background']" usource="nav/style"/>
      </el-collapse-item>

    </el-collapse>
  </div>
</template>
<script>
import BackgroundControl from '@/components/sidebar/panels/style/BackgroundControl';
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import AvailableInPro from '@/components/controls/free/AvailableInPro';

export default {
  name: 'NavitgationBasicStyleUi',
  components: {
    AvailableInPro,
    BackgroundControl,
  },
  extends: BasicStyleBasePanel,
  data() {
    return {
      activeName_: 'background',
      background: {
        types: ['none', 'image', 'gradient'],
      },
    };
  },
};
</script>
