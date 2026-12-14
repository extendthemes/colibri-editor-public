<template>
  <el-collapse
    v-model="activeName"
    :accordion="true">
    <el-collapse-item
      title="Summary"
      name="summary">
      <h-color-picker
        :value="getStyle('typography.color','',{styledComponent: 'excerpt'})"
        label="Text color"
        @change="setStyleFromChild('typography.color', $event,{styledComponent: 'excerpt'})"/>
      <typography
        :value="getStyle('typography', {},{styledComponent: 'excerpt'})"
        :layout-config="{last: {labelSpacing: 'none'}}"
        @change="setStyleFromChild('typography', $event,{styledComponent: 'excerpt'})"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';

export default {
  name: 'ProductExcerptBasicStyle',
  components: {
    SidebarLayoutControl,
    HColorPicker,
    Typography,
  },
  extends: BasicStyleBasePanel,
  data() {
    return { activeName_: 'summary' };
  },
};
</script>
