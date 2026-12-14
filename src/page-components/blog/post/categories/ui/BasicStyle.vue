<template>
  <el-collapse
    v-model="activeName"
    :accordion="true">
    <el-collapse-item
      title="Link"
      name="link">
      <h-color-picker
        :value="getStyle('typography.color','',{styledComponent: 'categoriesLinks'})"
        label="Link color"
        @change="setStyleFromChild('typography.color', $event,{styledComponent: 'categoriesLinks'})"/>
      <h-color-picker
        :value="getStyle('typography.color','',{styledComponent: 'categoriesLinks',state:'hover'})"
        label="Link hover color"
        @change="setStyleFromChild('typography.color', $event,{styledComponent: 'categoriesLinks',state:'hover'})"/>
      <typography
        :value="getStyle('typography', {},{styledComponent: 'categoriesLinks'})"
        :layout-config="{last: {labelSpacing: 'none'}}"
        @change="setStyleFromChild('typography', $event,{styledComponent: 'categoriesLinks'})"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';

export default {
  name: 'ProductCategoriesBasicStyle',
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
