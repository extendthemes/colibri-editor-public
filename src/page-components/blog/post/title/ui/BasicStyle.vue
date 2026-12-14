<template>
  <el-collapse
    v-model="activeName"
    :accordion="true">
    <el-collapse-item
      title="Title"
      name="title">
      <h-color-picker
        :value="typographyColor"
        label="Text color"
        @change="setStyleFromChild('typography.color', $event,{styledComponent: 'title'})"/>
      <typography
        :tag="styledComponentTag"
        :value="getStyle('typography',{},{styledComponent: 'title'})"
        :layout-config="{last: {labelSpacing: 'large'}}"
        type="heading"
        @change="setStyleFromChild('typography', $event,{styledComponent: 'title'})"/>
      <text-shadow
        :value="getStyle('textShadow', {},{styledComponent: 'title'})"
        @change="setStyleFromChild('textShadow', $event,{styledComponent: 'title'})"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import TextShadow from '@/components/sidebar/panels/style/TextShadow';
import { InheritableMixin } from '@/components/sidebar/panels/common/mixins/inheritable';
import _ from '@/common/utils/lodash';

export default {
  name: 'ProductNavButtonBasicStyle',
  components: {
    SidebarLayoutControl,
    HColorPicker,
    Typography,
    TextShadow,
  },
  extends: BasicStyleBasePanel,
  mixins: [InheritableMixin],
  data() {
    return { activeName_: 'title' };
  },
  computed: {
    styledComponentTag() {
      return this.getLocalProp('headingType');
    },
    typographyColor() {
      let colorPath = `${this.getLocalProp('headingType', '')}.color`;
      let inheritedColor = _.get(this.inheritedStyle.typography, colorPath);
      return this.getStyle('typography.color', inheritedColor, {
        styledComponent: 'title',
      });
    },
  },
};
</script>
