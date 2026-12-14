<template>
  <el-collapse
    v-model="activeName"
    :accordion="true">
    <el-collapse-item
      title="Thumbnail"
      name="thumbnail">
      <box-shadow
        :value="getStyle('boxShadow', {})"
        :layout-config="{last: {labelSpacing: 'large'}}"
        :show-position="false"
        @change="setStyleFromChild('boxShadow', $event)"/>
      <border
        :value="getStyle('border', {})"
        @change="setStyleFromChild('border', $event)"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import Border from '@/components/sidebar/panels/style/Border';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import BoxShadow from '@/components/sidebar/panels/style/BoxShadow';
import thumbnailConfig from '../config';
export default {
  name: 'ProductExcerptBasicStyle',
  components: {
    SidebarLayoutControl,
    SliderWithUnit,
    BoxShadow,
    Border,
  },
  extends: BasicStyleBasePanel,
  data() {
    return { thumbnailConfig, activeName_: 'thumbnail' };
  },
};
</script>
