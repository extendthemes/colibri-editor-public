<template>
  <el-collapse
    v-model="activeName"
    :accordion="true">
    <el-collapse-item
      title="Link"
      name="link">
      <h-color-picker
        :value="getStyle('typography.color','',{styledComponent: 'tagsLinks'})"
        label="Link color"
        @change="setStyleFromChild('typography.color', $event,{styledComponent: 'tagsLinks'})"/>
      <h-color-picker
        :value="getStyle('typography.color','',{styledComponent: 'tagsLinks',state:'hover'})"
        label="Link hover color"
        @change="setStyleFromChild('typography.color', $event,{styledComponent: 'tagsLinks',state:'hover'})"/>
      <typography
        :value="getStyle('typography', {},{styledComponent: 'tagsLinks'})"
        :layout-config="{last: {labelSpacing: 'none'}}"
        @change="setStyleFromChild('typography', $event,{styledComponent: 'tagsLinks'})"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';

export default {
  name: 'ProductTagsBasicStyle',
  components: {
    SidebarLayoutControl,
    HColorPicker,
    Typography,
  },
  extends: BasicStyleBasePanel,
  data() {
    return { activeName_: 'link' };
  },
};
</script>
