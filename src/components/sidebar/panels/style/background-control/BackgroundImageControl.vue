<template>
  <div>
    <el-popover
      ref="imageOptionsPopper"
      popper-class="sidebar-popover-container"
      placement="right"
      width="300"
      trigger="click">
      <sidebar-layout-control label-spacing="medium">
        <label slot="label">Position</label>
        <select-control-old
          slot="labelRight"
          :items="positionsItems"
          :value="getDDPosition"
          @change="setPosition"/>
      </sidebar-layout-control>
      <sidebar-layout-control label-spacing="medium">
        <label slot="label">Attachment</label>
        <select-control-old
          slot="labelRight"
          :items="attachmentItems"
          :value="getValue('attachment')"
          @change="setValue('attachment', $event)"/>
      </sidebar-layout-control>
      <sidebar-layout-control label-spacing="medium">
        <label slot="label">Repeat</label>
        <select-control-old
          slot="labelRight"
          :items="repeatItems"
          :value="getValue('repeat')"
          @change="setValue('repeat', $event)"/>
      </sidebar-layout-control>

      <sidebar-layout-control :v-bind="sizeLayoutConfig">
        <label slot="label">Size</label>
        <select-control-old
          slot="labelRight"
          :items="sizeItems"
          :value="getValue('size')"
          @change="setValue('size', $event)"/>
      </sidebar-layout-control>
      <template v-if="hasCustomSize">
        <slider-with-unit
          :use-reset-button="true"
          :value="getValue('sizeCustom.x')"
          :layout-config="{last: {controlSpacing: 'medium'}}"
          label="Custom size x"
          @reset="handleReset('sizeCustom.x')"
          @change="setValue('sizeCustom.x', $event, true)"/>
        <slider-with-unit
          :use-reset-button="true"
          :value="getValue('sizeCustom.y')"
          :layout-config="{last: {controlSpacing: 'none'}}"
          label="Custom size y"
          @reset="handleReset('sizeCustom.y')"
          @change="setValue('sizeCustom.y', $event, true)"/>
      </template>

    </el-popover>


    <sidebar-layout-control v-bind="mediaPickerLayout">
      <label slot="label">Image</label>
      <options-button
        v-popover:imageOptionsPopper
        v-show="!getValue('useParallax')"
        slot="labelRight"/>
      <media-picker
        slot="control"
        :value="getValue('source.url')"
        :position="getPointerPosition"
        :disabled-dot="mediaPickerDisabledDot"
        title="Image path"
        @change="setValue('source.url', $event.url)"
        @changePosition="setPosition"/>
    </sidebar-layout-control>

    <sidebar-layout-control v-if="showFeaturedImage">
      <label slot="label">Use feature image if available</label>
      <el-switch
        slot="labelRight"
        ref="useFeaturedImg"
        :value="getValue('source.useFeaturedImg')"
        @change="setFeaturedImage"/>
    </sidebar-layout-control>
    <sidebar-layout-control
      v-if="showParallax && !disableParallax"
      label-spacing="none">
      <label slot="label">Use parallax</label>
      <el-switch
        ref="parallaxSwitch"
        slot="labelRight"
        :value="getValue('useParallax')"
        @change="setParallax"/>
    </sidebar-layout-control>
  </div>
</template>


<script>
import MediaPicker from '../../../../controls/MediaPicker';
import ChildCommunication from '../../../../../common/mixins/communications/child-communication';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';
import {
  properties,
  positionMapping,
  coordinatePositionToText,
} from '@/common/node-structure/styles/background/image';
import OptionsButton from '@/components/controls/OptionsButton';
import ProMixin from '@/common/mixins/pro-mixin';
import SliderWithUnit from '@/components/controls/SliderWithUnit';

let positionsItems = properties.position;
let attachmentItems = properties.attachment;
let repeatItems = properties.repeat;
let sizeItems = properties.size;

export default {
  name: 'BackgroundImageControl',
  components: {
    SliderWithUnit,
    OptionsButton,
    MediaPicker,
    SidebarLayoutControl,
    SelectControlOld,
  },

  mixins: [ChildCommunication, ProMixin],
  props: {
    value: {
      type: Object,
      required: true,
    },
    backgroundSettings: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      positionsItems,
      attachmentItems,
      repeatItems,
      sizeItems,
      localPosition: '',
    };
  },

  computed: {
    showFeaturedImage() {
      return this.getComponentSetting('featuredImage.show');
    },
    mediaPickerLayout() {
      if (this.showParallax || this.showFeaturedImage) {
        return {
          controlSpacing: 'extraLarge',
        };
      } else {
        return {
          controlSpacing: 'none',
        };
      }
    },
    hasCustomSize() {
      return this.getValue('size') === 'custom';
    },
    sizeLayoutConfig() {
      if (this.hasCustomSize) {
        return {
          last: {
            labelSpacing: 'medium',
          },
        };
      } else {
        return {
          last: {
            labelSpacing: 'none',
          },
        };
      }
    },
    showParallax() {
      return this.getComponentSetting('showParallax');
    },
    disableParallax() {
      return this.getComponentSetting('disableParallax', false);
    },
    position() {
      if (this.localPosition) {
        return this.localPosition;
      }

      return this.getValue('position');
    },
    mediaPickerDisabledDot() {
      return (
        this.getValue('useParallax') ||
        (this.getValue('attachment') === 'fixed' && !this.hasCustomSize)
      );
    },

    getDDPosition() {
      let positions = _.map(positionsItems, 'value');

      if (positions.indexOf(this.position) === -1) {
        return 'custom';
      } else {
        return this.position;
      }
    },

    getPointerPosition() {
      if (positionMapping[this.position]) {
        return positionMapping[this.position];
      } else {
        return this.position;
      }
    },
  },

  watch: {
    localPosition() {
      this.setValue('position', this.localPosition);
    },
  },
  methods: {
    getComponentSetting(path, defaultValue) {
      return _.get(this.backgroundSettings, `image.${path}`, defaultValue);
    },
    setFeaturedImage($event) {
      this.setValue('source.useFeaturedImg', $event);
    },
    setParallax($event) {
      if (this.disableParallax) {
        return;
      }
      this.setValue('useParallax', $event);
    },
    setPosition(value) {
      if (!_.isString(value)) {
        let possibleValue = coordinatePositionToText(value);
        if (possibleValue) {
          value = possibleValue;
        }
      }

      this.$set(this, 'localPosition', value);
    },
  },
};
</script>
