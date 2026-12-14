<template>
  <div>
    <sidebar-layout-control>
      <label slot="label">Button size</label>
      <select-control
        slot="control"
        :value="getPropInMedia('buttonSize')"
        :items="buttonConfig.buttonSizeOptions"
        @change="handleButtonSizeChange"/>
    </sidebar-layout-control>


    <template v-if="getPropInMedia('buttonSize')==='custom'">
      <button-width
        :store-options="{styledComponent: 'outer'}"
        :panels-data="panelsData"
        :type="dimensionType"
        :layout-config="buttonWidthLayoutConfig"
        label="Button dimension"
        @changeType="handleChangeButtonWidth"/>
      <slider-with-unit
        v-if="showHorizontalPadding"
        :value="getStyle('padding.left',{})"
        :min="buttonConfig.horizontalPaddingOptions.min"
        :max="buttonConfig.horizontalPaddingOptions.max"
        :step="buttonConfig.horizontalPaddingOptions.step"
        :unit-options="buttonConfig.dimensionsUnits"
        label="Horizontal padding"
        value-can-be-empty
        @change="setStyleFromChild('padding.left', $event);setStyleFromChild('padding.right', $event)"/>
      <slider-with-unit
        :value="getStyle('padding.top',{})"
        :min="buttonConfig.verticalPaddingOptions.min"
        :max="buttonConfig.verticalPaddingOptions.max"
        :step="buttonConfig.verticalPaddingOptions.step"
        :unit-options="buttonConfig.dimensionsUnits"
        :layout-config="verticalPaddingLayout"
        label="Vertical padding"
        value-can-be-empty
        @change="setStyleFromChild('padding.top', $event);setStyleFromChild('padding.bottom', $event)"/>
      <horizontal-align
        v-if="showHorizontalTextAlign"
        :value="getPropInMedia('horizontalAlign')"
        :layout-config="{last: {controlSpacing: 'large'},useSeparator:true}"
        label="Text horizontal align"
        @change="setPropInMedia('horizontalAlign', $event)"/>
    </template>
  </div>
</template>
<script>
import ButtonWidth from '@/page-components/button/content/ButtonWidth';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import HorizontalAlign from '@/components/sidebar/panels/content/HorizontalAlign';
import buttonConfig from '@/page-components/button/config';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import ButtonSizeMixin from '@/page-components/button/ui/mixins/button-size';
import smallDefault from '@/page-components/button/data/button-sizes/small';
import mediumDefault from '@/page-components/button/data/button-sizes/medium';
import largeDefault from '@/page-components/button/data/button-sizes/large';
import { getPreviewElementByModelId } from '@/common/utils/dom';
import { toFixedNoRounding } from '@/common/utils/math';

let buttonDefaults = {
  smallDefault,
  mediumDefault,
  largeDefault,
};

export default {
  name: 'ButtonSize',
  components: {
    HorizontalAlign,
    SliderWithUnit,
    SidebarLayoutControl,
    ButtonWidth,
  },
  extends: ContentBasePanel,
  mixins: [ButtonSizeMixin],
  data() {
    return {
      buttonConfig,
      buttonDefaults,
    };
  },
  computed: {
    buttonWidthLayoutConfig() {
      let layoutConfig = {};
      if (this.showHorizontalTextAlign) {
        layoutConfig = {
          last: {
            controlSpacing: 'extraLarge',
          },
        };
      } else {
        layoutConfig = {
          last: {
            controlSpacing: 'large',
          },
        };
      }
      return layoutConfig;
    },
    verticalPaddingLayout() {
      if (!this.showHorizontalTextAlign) {
        return { last: { controlSpacing: 'large' }, useSeparator: true };
      } else {
        return { last: { controlSpacing: 'large' }, useSeparator: true };
      }
    },
    dimensionType() {
      return this.getProp('buttonWidth');
    },
    showHorizontalPadding() {
      return this.dimensionType === 'fitToContent';
    },
    showHorizontalTextAlign() {
      return this.dimensionType !== 'fitToContent';
    },
  },
  methods: {
    handleButtonSizeChange($event) {
      this.setPropInMedia('buttonSize', $event);
      this.resetStyle($event);
      this.setButtonSize($event, buttonDefaults);
    },
    resetStyle($event) {
      let outerOptions = {
        styledComponent: 'outer',
        unset: true,
      };
      if ($event !== 'custom') {
        this.setStyle('width', null, outerOptions);
        this.setProp('buttonWidth', 'fitToContent');
      }
    },
    handleChangeButtonWidth(type) {
      if (type === 'custom') {
        let currentWidth = this.getButtonWidth();
        this.setStyle(
          'width',
          { unit: 'px', value: currentWidth },
          { styledComponent: 'outer' },
        );
        let currentPadding = this.getStyle('padding', {});
        let horizontalPadding = {
          left: currentPadding.left,
          right: currentPadding.right,
        };
        this.setPropInMedia(
          'customWidth.lastHorizontalPadding',
          horizontalPadding,
        );
      }
      this.setProp('buttonWidth', type);
      this.setStyleButton(type);
    },
    getButtonWidth() {
      let node = getPreviewElementByModelId(this.modelId);
      if (!node) {
        return 0;
      }
      let style = window.getComputedStyle(node);
      return toFixedNoRounding(parseFloat(style.getPropertyValue('width')), 2);
    },
    setStyleButton($event) {
      if ($event === 'custom') {
        this.setStyle('padding.left', null, { unset: true });
        this.setStyle('padding.right', null, { unset: true });
      } else {
        let savedHorizontalPadding = this.getPropInMedia(
          'customWidth.lastHorizontalPadding',
        );
        this.setStyle('padding', savedHorizontalPadding);
        this.setPropInMedia('horizontalAlign', null, { unset: true });
      }
    },
  },
};
</script>
