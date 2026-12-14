<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Thumbnail properties"
      name="thumbnailProperties">

      <sidebar-layout-control 
        :label-spacing="labelShowPlaceholder" 
        :use-separator="!getLocalProp('showPlaceholder')">
        <label slot="label">Show image placeholder</label>
        <el-switch
          slot="labelRight"
          :value="getLocalProp('showPlaceholder')"
          @change="togglePlaceholder"/>
      </sidebar-layout-control>

      <h-color-picker
        v-if="getLocalProp('showPlaceholder')"
        :layout-config="{last: {labelSpacing: 'large'}, useSeparator: true}"
        :value="getStyle('background.color','')"
        label="Placeholder color"
        @change="setStyleFromChild('background.color', $event, {styledComponent: ''} )"/>
      
      <sidebar-layout-control
        label-spacing="large"
        control-spacing="large">
        <label slot="label">Image Size</label>
        <select-control-old
          slot="labelRight"
          :items="config.ObjectFitOptions"
          :value="getStyle('object.fit', '', imageOptions)"
          @change="setStyle('object.fit', $event, imageOptions)"/>
      </sidebar-layout-control>

      <slider-with-unit
        v-if="!showOriginalImage"
        :layout-config="{last: {labelSpacing: 'medium'}}"
        :value="getStyle('height', undefined, imageOptions)"
        :min="0"
        :max="1000"
        :step="1"
        label="Height"
        value-can-be-empty
        @change="setStyleFromChild('height', $event, imageOptions)"/>

      <sidebar-layout-control 
        v-if="!showOriginalImage"
        :use-separator="true"
        label-spacing="medium">
        <label slot="label">Position</label>
        <select-control-old
          slot="labelRight"
          :items="config.position"
          :value="getDDPosition"
          @change="setPosition"/>
      </sidebar-layout-control>

      <sidebar-layout-control>
        <label slot="label">Add link</label>
        <el-switch
          slot="labelRight"
          :value="getLocalProp('addLink')"
          @change="setLocalProp('addLink', $event)"/>
      </sidebar-layout-control>

      <text-align-ui-wrapper/>
      
      <vertical-align
        :value="getPropInMedia('verticalAlign')"
        label="Content vertical position"
        @change="setPropInMedia('verticalAlign', $event)"/>
    </el-collapse-item>
  </el-collapse>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import productThumbnailConfig from '../config';
import HColorPicker from '@/components/controls/ColorPicker';
import SelectControlOld from '@/components/controls/SelectOld';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import { productThumbnailDefaultStyle } from '@/page-components/blog/post/thumbnail/defaults';
import VerticalAlign from '@/components/sidebar/panels/content/VerticalAlign';
import SliderWithUnit from '@/components/controls/SliderWithUnit';

import config from '../config';

export default {
  name: 'ProductThumbnailContent',
  components: {
    SliderWithUnit,
    VerticalAlign,
    SidebarLayoutControl,
    HColorPicker,
    SelectControlOld,
    TextAlignUiWrapper,
  },
  extends: ContentBasePanel,
  data() {
    return {
      productThumbnailConfig,
      activeName_: 'thumbnailProperties',
      localPosition: '',
      imageOptions: { styledComponent: 'image' },
    };
  },
  computed: {
    showOriginalImage() {
      return (
        this.getStyle('object.fit', '', this.imageOptions) ==
        config.ObjectFitValues.FILL
      );
    },
    position() {
      if (this.localPosition) {
        return this.localPosition;
      }
      return this.getStyle('object.position', '', this.imageOptions);
    },
    getDDPosition() {
      let positions = _.map(this.config.position, 'value');

      if (positions.indexOf(this.position) === -1) {
        return 'custom';
      } else {
        return this.position;
      }
    },
    labelShowPlaceholder() {
      if (this.getLocalProp('showPlaceholder')) {
        return 'large';
      }
      return 'none';
    },
  },
  watch: {
    localPosition() {
      this.setStyle('object.position', this.localPosition, this.imageOptions);
    },
  },
  created() {
    this.config = config;
  },
  methods: {
    setPosition(value) {
      this.$set(this, 'localPosition', value);
    },
    togglePlaceholder(value) {
      this.setLocalProp('showPlaceholder', value);
      if (value) {
        this.setStyle(
          'background.color',
          productThumbnailDefaultStyle.background.color,
        );
      } else {
        this.setStyle('background.color', 'rgba(255,255,255,0)');
      }
    },
  },
};
</script>
