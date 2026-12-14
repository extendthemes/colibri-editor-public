<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Text"
        name="text">
        <available-in-pro usource="copyright/style"/>
      </el-collapse-item>

    </el-collapse>
  </div>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import TextShadow from '@/components/sidebar/panels/style/TextShadow';
import SelectControlOld from '@/components/controls/SelectOld';
import headingConfig from '@/page-components/heading/index';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import InputWithDelay from '@/components/controls/InputWithDelay';
import { InheritableMixin } from '@/components/sidebar/panels/common/mixins/inheritable';
import _ from '@/common/utils/lodash';
import AvailableInPro from '@/components/controls/free/AvailableInPro';

export default {
  name: 'HeadingBasicStyleUi',
  components: {
    AvailableInPro,
    SidebarLayoutControl,
    HColorPicker,
    Typography,
    TextShadow,
    SelectControlOld,
    SliderWithUnit,
    InputWithDelay,
  },
  extends: BasicStyleBasePanel,
  mixins: [InheritableMixin],
  data() {
    return { headingConfig, activeName_: 'text' };
  },
  computed: {
    styledComponentTag() {
      return 'p';
    },
    typographyColor() {
      let colorPath = `${this.styledComponentTag}.color`;
      let inheritedColor = _.get(this.inheritedStyle.typography, colorPath);
      return this.getStyle('typography.color', inheritedColor);
    },
    labelSpacingStyle() {
      if (this.getProp('fancy.typeStyle') === 'none') {
        return 'none';
      }
      return 'large';
    },
  },
};
</script>
