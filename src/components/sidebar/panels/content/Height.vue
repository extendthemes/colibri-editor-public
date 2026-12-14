<template>
  <div>
    <sidebar-layout-control
      v-if="!showAsDropdown"
      v-show="/* disabled */ true || mainMediaIsSelected"
      :control-spacing="typeControlSpacing"
      :label-spacing="getLayoutData('internal.labelSpacing')">
      <label slot="label">{{ label }}</label>
      <select-control
        slot="control"
        :value="getValue('type')"
        :items="itemsControl"
        @change="changeHeightType"/>
    </sidebar-layout-control>
    <sidebar-layout-control
      v-if="showAsDropdown"
      :label-spacing="typeControlSpacingForDropdown">
      <label slot="label">{{ label }}</label>
      <select-control-old
        slot="labelRight"
        :value="getValue('type')"
        :items="itemsControl"
        @change="changeHeightType"/>
    </sidebar-layout-control>
    <slider-with-unit
      v-if="showMinHeightSlider"
      :value="getValue('min-height')"
      :unit-options="heightConfig.minHeightUnits"
      :min="minHeightControlUnitsSettings.min"
      :max="minHeightControlUnitsSettings.max"
      :step="minHeightControlUnitsSettings.step"
      :show-slider="showMinHeightSlider "
      :layout-config="{last: getLayoutData('last')}"
      label="Minimum height"
      @change="setValue('min-height',$event, true)"
      @reset="handleReset('')"/>

    <sidebar-layout-separator v-if="getLayoutData('useSeparator')"/>
  </div>
</template>

<script>
import SelectControl from '@/components/controls/Select';
import heightConfig, {
  HeightTypes,
} from '@/common/node-structure/props/custom-height';
import RootCommunication from '@/common/mixins/communications/root-communication';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutSeparator from '@/components/layout/SidebarLayoutSeparator';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';
import ResetButton from '@/components/controls/ResetButton';
import { getPreviewElementByModelId, vhToPx, pxToVh } from '@/common/utils/dom';
import { toFixedNoRounding } from '@/common/utils/math';
import _ from '@/common/utils/lodash';
import SelectControlOld from '@/components/controls/SelectOld';

export default {
  name: 'Height',
  components: {
    SelectControlOld,
    SelectControl,
    SliderWithUnit,
    SidebarLayoutControl,
    SidebarLayoutSeparator,
    ResetButton,
  },
  mixins: [RootCommunication, SidebarLayoutMixin],
  props: {
    value: {},
    label: {
      default: 'Height',
    },
    mainMediaIsSelected: {
      type: Boolean,
      default: true,
    },
    layoutConfig: {
      type: Object,
      default() {
        return {};
      },
    },
    showHeightFullScreen: {
      type: Boolean,
      default: true,
    },
    showHeightAuto: {
      type: Boolean,
      default: true,
    },
    modelId: {},
    showAsDropdown: {
      type: Boolean,
      default: false,
    },
  },

  data() {
    return {
      heightConfig,
    };
  },
  computed: {
    itemsControl() {
      let optionsByValue = _.keyBy(heightConfig.heightOptions, element => {
        return element.value;
      });
      let options = [optionsByValue[HeightTypes.MIN_HEIGHT]];
      if (this.showHeightFullScreen) {
        options.push(optionsByValue[HeightTypes.FULL_SCREEN]);
      }
      if (this.showHeightAuto) {
        options.push(optionsByValue[HeightTypes.FIT_TO_CONTENT]);
      }
      return options;
    },
    val() {
      return _.merge({}, this.heightConfig.defaultValue, this.value);
    },
    minHeightControlUnitsSettings() {
      return this.heightConfig.minHeightUnitsOptions[
        this.getValue('min-height.unit')
      ];
    },
    showMinHeightSlider() {
      if (
        this.getValue('type') === HeightTypes.MIN_HEIGHT
      ) {
        return true;
      }

      return false;
    },
    typeControlSpacing() {
      switch (this.getValue('type')) {
        case 'min-height':
          return this.getLayoutData('internal.controlSpacing');
        default:
          if (this.getLayoutData('useSeparator')) {
            return 'none';
          }
          return this.getLayoutData('internal.controlSpacing');
      }
    },
    typeControlSpacingForDropdown() {
      switch (this.getValue('type')) {
        case 'min-height':
          return 'large';
        default:
          if (this.getLayoutData('useSeparator')) {
            return 'none';
          }
          return 'large';
      }
    },
    customHeightControlSpacing() {
      if (this.getLayoutData('useSeparator')) {
        return 'none';
      }
      return this.getLayoutData('last.controlSpacing');
    },
  },
  methods: {
    changeHeightType($event) {
      if ($event === HeightTypes.MIN_HEIGHT) {
        this.setMinHeightContentHeight();
      }
      this.setValue('type', $event);
    },
    setMinHeightContentHeight() {
      let currentHeight = this.getCurrentHeight();

      let minHeight = this.getValue('min-height');
      let minHeightUnit = _.get(minHeight, 'unit');

      switch (minHeightUnit) {
        case 'vh':
          currentHeight = toFixedNoRounding(pxToVh(currentHeight), 0);
          break;
      }

      this.setValue('min-height', {
        unit: minHeightUnit,
        value: currentHeight,
      });
    },
    getCurrentHeight() {
      try {
        let iframeElement = getPreviewElementByModelId(this.modelId);
        let forcedHeightAuto = 'height-auto-forced';
        iframeElement.classList.add(forcedHeightAuto);
        let elementHeight = _.get(
          iframeElement.getBoundingClientRect(),
          'height',
        );
        iframeElement.classList.remove(forcedHeightAuto);

        return elementHeight;
      } catch (e) {
        console.error(e);
        return 0;
      }
    },
  },
};
</script>
