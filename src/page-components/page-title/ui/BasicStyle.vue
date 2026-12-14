<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Text"
        name="text">
        <available-in-pro usource="title/style"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<script>
import pageTitleConfig from '@/page-components/page-title/index';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import TextShadow from '@/components/sidebar/panels/style/TextShadow';
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import { InheritableMixin } from '@/components/sidebar/panels/common/mixins/inheritable';
import _ from '@/common/utils/lodash';
import AvailableInPro from '@/components/controls/free/AvailableInPro';

export default {
  name: 'PageTitleBasicStyle',
  components: {
    AvailableInPro,
    HColorPicker,
    Typography,
    TextShadow,
  },
  extends: BasicStyleBasePanel,
  mixins: [InheritableMixin],
  data() {
    return { pageTitleConfig, activeName_: 'text' };
  },
  computed: {
    styledComponentTag() {
      return this.getLocalProp('tag');
    },
    typographyColor() {
      let colorPath = `${this.getLocalProp('tag', '')}.color`;
      let inheritedColor = _.get(this.inheritedStyle.typography, colorPath);
      return this.getStyle('typography.color', inheritedColor);
    },
  },
};
</script>
