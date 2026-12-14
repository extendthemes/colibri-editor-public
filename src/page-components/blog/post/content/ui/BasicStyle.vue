<template>
  <el-collapse
    v-model="activeName"
    :accordion="true">
    <el-collapse-item
      title="Content"
      name="content">
      <h-color-picker
        :value="getStyle('typography.color','',{styledComponent: 'content'})"
        label="Text color"
        @change="setStyleFromChild('typography.color', $event,{styledComponent: 'content'})"/>
      <typography
        :value="getStyle('typography', {},{styledComponent: 'content'})"
        :layout-config="{last: {labelSpacing: 'none'}}"
        @change="setStyleFromChild('typography', $event,{styledComponent: 'content'})"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';

export default {
  name: 'ProductContentBasicStyle',
  components: {
    SidebarLayoutControl,
    HColorPicker,
    Typography,
  },
  extends: BasicStyleBasePanel,
  data() {
    return { activeName_: 'content' };
  },
};
</script>
