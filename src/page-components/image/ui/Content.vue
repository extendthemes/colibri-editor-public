<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Image Properties"
        name="imageProperties">
        <sidebar-layout-control>
          <label slot="label">Image</label>
          <media-picker
            slot="control"
            :value="getLocalProp('url')"
            @change="setImage($event)"/>
        </sidebar-layout-control>

        <sidebar-layout-control>
          <label slot="label">Image dimensions</label>
          <select-control-old
            slot="control"
            :value="getLocalProp('size')"
            :items="sizes"
            @change="setImageSize($event)"/>
        </sidebar-layout-control>

        <sidebar-layout-control label-spacing="extraLarge">
          <label slot="label">Custom size</label>
          <el-switch
            v-popover:customSizePoppper
            slot="labelRight"
            :value="getLocalProp('useCustomSize')"
            @change="handleChangeCustomSize"/>
          <settings-button
            v-popover:customSizePoppper
            slot="labelRight1"
            :disabled="!getLocalProp('useCustomSize')"/>
        </sidebar-layout-control>
        <el-popover
          ref="customSizePoppper"
          placement="right"
          width="300"
          popper-class="sidebar-popover-container"
          trigger="click">

          <sidebar-layout-control>
            <label slot="label">Max height</label>
            <link-button
              slot="labelRight"
              @click="setStyle('maxHeight.value', '', storeOptions.imageUnset)">
              NONE
            </link-button>
            <slider-with-unit
              slot="control"
              :unit-options="imageConfig.customSize.units"
              :slider-limit-by-unit="imageConfig.customSize.unitsSettings"
              :value="getStyle('maxHeight', '',storeOptions.image)"
              @change="setStyleFromChild('maxHeight', $event, storeOptions.image)"/>
          </sidebar-layout-control>
          <sidebar-layout-control>
            <label slot="label">Max width</label>
            <link-button
              slot="labelRight"
              @click="setStyle('maxWidth.value', '', storeOptions.imageUnset)">
              NONE
            </link-button>
            <slider-with-unit
              slot="control"
              :unit-options="imageConfig.customSize.units"
              :slider-limit-by-unit="imageConfig.customSize.unitsSettings"
              :value="getStyle('maxWidth', '', storeOptions.image)"
              @change="setStyleFromChild('maxWidth', $event, storeOptions.image)"/>
          </sidebar-layout-control>

        </el-popover>


        <text-align-ui-wrapper
          :justify="false"
          :options="{styledComponent:''}"/>

        <sidebar-layout-control
          label-spacing="large">
          <label slot="label">Show caption</label>
          <el-switch
            slot="labelRight0"
            :value="getLocalProp('showCaption')"
            @change="setLocalProp('showCaption', $event)"/>
        </sidebar-layout-control>

        <sidebar-layout-control
          v-if="getLocalProp('showCaption')"
          label-spacing="large">
          <label slot="label">Caption</label>
          <el-input
            slot="control"
            :value="getLocalProp('caption.text')"
            type="input"
            @input="setLocalProp('caption.text',$event);setCaption($event)"/>
        </sidebar-layout-control>

        <link-control
          :value="getLocalProp('link')"
          :layout-config="{last: {controlSpacing: 'none'}, internal: {controlSpacing: 'medium'}}"
          @change="setPropFromChild('link', $event, {local : true})"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import MediaPicker from '@/components/controls/MediaPicker';
import ContentBasePanel from '../../../components/sidebar/panels/ContentBasePanel';
import SelectControl from '@/components/controls/Select';
import MediaSelector from '@/components/sidebar/panels/common/Media';
import ResetButton from '@/components/controls/ResetButton';
import LinkControl from '@/components/sidebar/panels/content/LinkControl';
import PropertyListMixin from '@/page-components/common/mixins/property-list';
import imageConfig from '@/page-components/image/index';
import HorizontalAlign from '@/components/sidebar/panels/content/HorizontalAlign';
import SelectControlOld from '@/components/controls/SelectOld';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import _ from '@/common/utils/lodash';
import { StoreModuleAttachments } from '@/page-components/image/store/image-queue';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import LinkButton from '@/components/controls/LinkButton';
import SettingsButton from '@/components/controls/SettingsButton';

let defaultSizes = [];
export default {
  name: 'ImageUi',
  components: {
    SettingsButton,
    LinkButton,
    SliderWithUnit,
    TextAlignUiWrapper,
    ResetButton,
    MediaSelector,
    SelectControl,
    MediaPicker,
    LinkControl,
    HorizontalAlign,
    SelectControlOld,
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  mixins: [PropertyListMixin],
  data() {
    return {
      defaultValue: imageConfig.defaultValue,
      imageConfig,
      activeName_: 'imageProperties',
      storeOptions: {
        imageUnset: {
          local: true,
          styledComponent: 'image',
          unset: true,
        },
        image: {
          local: true,
          styledComponent: 'image',
        },
      },
    };
  },
  computed: {
    link() {
      return this.getLocalProp('link');
    },

    attachments() {
      return _.get(
        this.$store.getters[StoreModuleAttachments.Getters.attachments],
        this.getLocalProp('imageId'),
        [],
      );
    },

    rawSizes() {
      let rawSizes = _.get(this.attachments, 'sizes', defaultSizes);
      return rawSizes;
    },

    sizes() {
      let sizes = [{ label: 'Responsive', value: '' }];
      _.each(this.rawSizes, (size, name) => {
        let fallbackName = _.upperFirst(name).replace(/_+/, ' '),
          label =
            this.$wp.data(`attachment_sizes.${name}`, fallbackName) +
            ` ( ${size.width}x${size.height} )`;

        sizes.push({
          label,
          value: name,
        });
      });
      return sizes;
    },
  },
  methods: {
    handleChangeCustomSize($event) {
      this.setLocalProp('useCustomSize', $event);
      this.setStyle('maxWidth.value', '', this.storeOptions.image);
      this.setStyle('maxHeight.value', '', this.storeOptions.image);
    },
    setImageSize($event) {
      let url = _.get(this.rawSizes, [$event ? $event : 'full', 'source_url']);
      this.setLocalProp('url', url);
      this.setLocalProp('size', $event);
    },

    setImage($event) {
      this.setLocalProp('url', $event.url);
      this.setLocalProp('caption.text', $event.caption);
      this.setLocalProp('imageId', $event.id);
      this.setLocalProp('size', '');
    },
    setCaption(captionText) {
      let obj = {
        caption: captionText,
      };
      this.$service.rest
        .post(`/wp/v2/media/${this.getLocalProp('imageId')}`, obj)
        .done(data => {});
    },
  },
};
</script>
