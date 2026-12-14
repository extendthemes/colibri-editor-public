<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Text"
        name="text">

        <h-color-picker
          :value="colorValue"
          label="Text color"
          @change="setStyleFromChild(`${typographyPath}.color`, $event, textOptions)"/>

        <typography
          :tag="typographyTag"
          :value="typographyValue"
          @change="setStyleFromChild(typographyPath, $event, textOptions)"/>

        <text-shadow
          :layout-config="{last: {labelSpacing: 'none'}}"
          :value="shadowValue"
          @change="setStyleFromChild('textShadow', $event, textOptions)"/>

      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import _ from '@/common/utils/lodash';
import { InheritableMixin } from '@/components/sidebar/panels/common/mixins/inheritable';
import { TextStyledComponents } from '@/page-components/text/types';
import TextShadow from '@/components/sidebar/panels/style/TextShadow';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import SelectControlOld from '@/components/controls/SelectOld';
import { PROPERTIES } from '@/page-components/text/config';
import SliderWithUnit from '@/components/controls/SliderWithUnit';

const STORE_OPTIONS = {
  listItemOptions: {
    styledComponent: 'listItem',
  },
  orderedListOptions: {
    styledComponent: 'orderedList',
  },
  unOrderedListOptions: {
    styledComponent: 'unOrderedList',
  },
  listOptions: {
    styledComponent: 'list',
  },
};

export default {
  name: 'TextBasicStyleUi',
  components: {
    SliderWithUnit,
    SelectControlOld,
    TextAlignUiWrapper,
    TextShadow,
    SidebarLayoutControl,
    HColorPicker,
    Typography,
  },
  extends: BasicStyleBasePanel,
  mixins: [InheritableMixin],
  data() {
    return {
      PROPERTIES,
      activeName_: 'text',
      textOptions: {},
      STORE_OPTIONS,
      typographyPath: 'typography.holders.p',
    };
  },
  computed: {
    colorValue() {
      let inherited = _.get(
        this.inheritedStyle,
        `typography.${this.typographyTag}`,
        {},
      );

      let style = this.getStyle(
        `${this.typographyPath}.color`,
        _.get(inherited, 'color', ''),
        this.textOptions,
      );
      return style;
    },
    shadowValue() {
      return this.getStyle('textShadow', {}, this.textOptions);
    },
    typographyValue() {
      return this.getStyle(this.typographyPath, {}, this.textOptions);
    },
    typographyTag() {
      return this.isLead ? 'lead' : 'p';
    },
    isLead() {
      return this.getProp('type') == 'lead';
    },
  },
};
</script>
