<template>
  <div class="column-spacing-container">
    <template v-if="!hideOuter">
      <div v-if="outerGapLinked">
        <sidebar-layout-control v-bind="getLayoutParams(outerLastSelectLayoutConfig)">
          <label slot="label">Space between {{ label }}s</label>
          <svgicon
            slot="labelRight0"
            :width="linkIconSize"
            :height="linkIconSize"
            class="active-link-symbol"
            name="font-awesome/link-symbol"/>

          <el-switch
            slot="labelRight1"
            :value="outerGapLinked"
            title="Same horizontal and vertical space"
            @change="updateOuterGapLinkValue"/>

          <select-control
            slot="control"
            :value="getValue('horizontalGap')"
            :items="Config.columnGapTypes"
            @change="updateGapType('horizontalGap', $event);
                     updateGapType('verticalGap', $event)"/>
        </sidebar-layout-control>
        <slider-with-unit
          v-if="getValue('horizontalGap') === GapValues.CUSTOM"
          :export-all-data="true"
          :unit-options="Config.customValueLimits.units"
          :slider-limit-by-unit="Config.customValueLimits.unitsSettings"
          :layout-config="outerLastSliderLayoutConfig"
          :value="getValue('custom.horizontalGap')"
          :label="`Custom ${label} spacing`"
          @change="setValue('custom.horizontalGap', $event, true);
                   setValue('custom.verticalGap', $event, true)"/>
      </div>

      <div v-if="!outerGapLinked">
        <sidebar-layout-control v-bind="getLayoutParams(internalSelectLayoutConfig)">
          <label slot="label">Horizontal space between {{ label }}s</label>
          <svgicon
            slot="labelRight0"

            :width="linkIconSize"
            :height="linkIconSize"
            name="font-awesome/link-symbol"/>
          <el-switch
            slot="labelRight1"
            :value="outerGapLinked"
            title="Same horizontal and vertical space"
            @change="updateOuterGapLinkValue"/>
          <select-control
            slot="control"
            :value="getValue('horizontalGap')"
            :items="Config.columnGapTypes"
            @change="updateGapType('horizontalGap', $event)"/>
        </sidebar-layout-control>
        <slider-with-unit
          v-if="getValue('horizontalGap') === GapValues.CUSTOM"
          :export-all-data="true"
          :unit-options="Config.customValueLimits.units"
          :slider-limit-by-unit="Config.customValueLimits.unitsSettings"
          :value="getValue('custom.horizontalGap')"
          :layout-config="{last: getLayoutData('internal')}"
          :label="`Custom ${label} spacing`"
          @change="setValue('custom.horizontalGap', $event, true)"/>

        <sidebar-layout-control v-bind="getLayoutParams(outerLastSelectLayoutConfig)">
          <label slot="label">Vertical space between {{ label }}s</label>
          <select-control
            slot="control"
            :value="getValue('verticalGap')"
            :items="Config.columnGapTypes"
            @change="updateGapType('verticalGap', $event)"/>
        </sidebar-layout-control>
        <slider-with-unit
          v-if="getValue('verticalGap') === GapValues.CUSTOM"
          :unit-options="Config.customValueLimits.units"
          :export-all-data="true"
          :slider-limit-by-unit="Config.customValueLimits.unitsSettings"
          :layout-config="outerLastSliderLayoutConfig"
          :value="getValue('custom.verticalGap')"
          :label="`Custom ${label} spacing`"
          @change="setValue('custom.verticalGap', $event, true)"/>
      </div>
    </template>
    <template v-if="!hideInner">
      <div v-if="innerGapLinked">
        <sidebar-layout-control v-bind="getLayoutParams(innerLastSelectLayoutConfig)">
          <label slot="label">{{ labelSentenceCase }} inner padding</label>
          <svgicon
            slot="labelRight0"
            :width="linkIconSize"
            :height="linkIconSize"
            class="active-link-symbol"
            name="font-awesome/link-symbol"/>
          <el-switch
            slot="labelRight1"
            :value="innerGapLinked"
            title="Same horizontal and vertical padding"
            @change="updateInnerGapLinkValue"/>
          <select-control
            slot="control"
            :value="getValue('horizontalInnerGap')"
            :items="innerGapTypes"
            @change="updateGapType('horizontalInnerGap', $event)
                     updateGapType('verticalInnerGap', $event)"/>
        </sidebar-layout-control>

        <slider-with-unit
          v-if="getValue('horizontalInnerGap') === GapValues.CUSTOM"
          :unit-options="Config.customValueLimits.units"
          :export-all-data="true"
          :slider-limit-by-unit="Config.customValueLimits.unitsSettings"
          :layout-config="{last: getLayoutData('last')}"
          :value="getValue('custom.horizontalInnerGap')"
          label="Custom inner padding"
          @change="setValue('custom.horizontalInnerGap', $event, true)
                   setValue('custom.verticalInnerGap', $event, true)"/>
      </div>
      <div v-if="!innerGapLinked">
        <sidebar-layout-control v-bind="getLayoutParams(internalSelectLayoutConfig)">
          <label slot="label">Horizontal {{ label }} inner padding</label>
          <svgicon
            slot="labelRight0"
            :width="linkIconSize"
            :height="linkIconSize"
            name="font-awesome/link-symbol"/>
          <el-switch
            slot="labelRight1"
            :value="innerGapLinked"
            title="Same horizontal and vertical padding"
            @change="updateInnerGapLinkValue"/>
          <select-control
            slot="control"
            :value="getValue('horizontalInnerGap')"
            :items="innerGapTypes"
            @change="updateGapType('horizontalInnerGap', $event)"/>
        </sidebar-layout-control>
        <slider-with-unit
          v-if="getValue('horizontalInnerGap') === GapValues.CUSTOM"
          :unit-options="Config.customValueLimits.units"
          :export-all-data="true"
          :slider-limit-by-unit="Config.customValueLimits.unitsSettings"
          :layout-config="{last: getLayoutData('internal')}"
          :value="getValue('custom.horizontalInnerGap')"
          label="Custom inner padding"
          @change="setValue('custom.horizontalInnerGap', $event, true)"/>
        <sidebar-layout-control v-bind="getLayoutParams(innerLastSelectLayoutConfig)">
          <label slot="label">Vertical column inner padding</label>
          <select-control
            slot="control"
            :value="getValue('verticalInnerGap')"
            :items="innerGapTypes"
            @change="updateGapType('verticalInnerGap', $event)"/>
        </sidebar-layout-control>
        <slider-with-unit
          v-if="getValue('verticalInnerGap') === GapValues.CUSTOM"
          :unit-options="Config.customValueLimits.units"
          :export-all-data="true"
          :slider-limit-by-unit="Config.customValueLimits.unitsSettings"
          :value="getValue('custom.verticalInnerGap')"
          :layout-config="{last: getLayoutData('last')}"
          label="Custom inner padding"
          @change="setValue('custom.verticalInnerGap', $event, true)"/>
      </div>
    </template>
  </div>
</template>
<script>
import SelectControl from '@/components/controls/Select';
import columnSpacingConfig from './column-spacing/index';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import RootCommunicationMixin from '@/common/mixins/communications/root-communication';
import _ from '@/common/utils/lodash';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';
import { getCombinedPaths } from '@/common/mixins/communications/communication-helpers';
import changeCase from 'change-case';

export default {
  name: 'ColumnSpacing',
  components: {
    SliderWithUnit,
    SelectControl,
    SidebarLayoutControl,
  },
  mixins: [RootCommunicationMixin, SidebarLayoutMixin],
  props: {
    value: {
      type: Object,
      default() {
        return {};
      },
    },
    showInheritInnerGap: {
      type: Boolean,
      default: false,
    },
    hideInner: {
      type: Boolean,
      default: false,
    },
    hideOuter: {
      type: Boolean,
      default: false,
    },
    label: {
      type: String,
      default: 'column',
    },
    layoutConfig: {
      type: Object,
      default() {
        return {
          last: {
            controlSpacing: 'extraLarge',
          },
        };
      },
    },
  },
  data() {
    return {
      Config: columnSpacingConfig,
      GapValues: columnSpacingConfig.GapValues,
      linkIconSize: '16',
      outerGapLinked: true,
      innerGapLinked: true,
    };
  },

  computed: {
    labelSentenceCase() {
      return changeCase.sentenceCase(this.label);
    },
    valueWithDefault() {
      let defaultValue = columnSpacingConfig.defaultValue;
      return _.merge({}, defaultValue, this.value);
    },
    val() {
      let data = {};
      let customData = _.get(this.valueWithDefault, 'custom');
      _.each(customData, (customGap, customGapName) => {
        let customGapValue = _.get(customGap, 'value');
        if (!customGapValue && customGapValue !== 0) {
          return;
        }
        _.set(data, customGapName, this.GapValues.CUSTOM);
      });

      return _.merge({}, this.valueWithDefault, data);
    },
    innerGapTypes() {
      if (this.showInheritInnerGap) {
        return columnSpacingConfig.columnInnerGapTypes;
      }
      return columnSpacingConfig.columnGapTypes;
    },

    internalSelectLayoutConfig() {
      return this.getLayoutData('internal');
    },
    outerLastSelectLayoutConfig() {
      if (
        this.getValue('horizontalGap') === this.GapValues.CUSTOM ||
        !this.hideInner
      ) {
        return this.getLayoutData('internal');
      } else {
        return this.getLayoutData('last');
      }
    },
    innerLastSelectLayoutConfig() {
      if (this.getValue('horizontalInnerGap') === this.GapValues.CUSTOM) {
        return this.getLayoutData('internal');
      } else {
        return this.getLayoutData('last');
      }
    },
    outerLastSliderLayoutConfig() {
      let data = null;
      if (!this.hideInner) {
        data = this.getLayoutData('internal');
      } else {
        data = this.getLayoutData('last');
      }

      return {
        last: data,
      };
    },

    innerGapAreLinked() {},
  },
  watch: {
    val(newValue, oldValue) {
      this.$nextTick(() => {
        this.updateLinkButtons();
      });
    },
  },
  methods: {
    gapsAreLinked(horizontalGapName, verticalGapName) {
      let horizontalGap = this.getValue(horizontalGapName);
      let verticalGap = this.getValue(verticalGapName);
      if (
        horizontalGap === verticalGap &&
        horizontalGap === this.GapValues.CUSTOM
      ) {
        if (
          this.getValue(`custom.${horizontalGapName}.value`) ===
          this.getValue(`custom.${verticalGapName}.value`)
        ) {
          return true;
        } else {
          return false;
        }
      }
      if (
        horizontalGap === verticalGap &&
        horizontalGap !== this.GapValues.CUSTOM
      ) {
        return true;
      }
      if (horizontalGap !== verticalGap) {
        return false;
      }
    },
    updateLinkButtons() {
      this.outerGapLinked = this.gapsAreLinked('horizontalGap', 'verticalGap');
      this.innerGapLinked = this.gapsAreLinked(
        'horizontalInnerGap',
        'verticalInnerGap',
      );
    },
    getLayoutParams(config) {
      return {
        controlSpacing: _.get(config, 'controlSpacing'),
        labelSpacing: _.get(config, 'labelSpacing'),
        useSeparator: _.get(config, 'useSeparator'),
      };
    },
    getGapValuesAtToggle(horizontalProperty, verticalProperty) {
      let horizontalGap = this.getValue(horizontalProperty);
      let verticalGap = this.getValue(verticalProperty);
      let customHorizontalGap = this.getValue(`custom.${horizontalProperty}`);
      let customHorizontalGapValue = customHorizontalGap.value;
      let customVerticalGapValue = this.getValue(
        `custom.${verticalProperty}.value`,
      );
      let GapValues = this.GapValues;
      if (horizontalGap === verticalGap && horizontalGap !== GapValues.CUSTOM) {
        return {};
      }

      if (horizontalGap !== verticalGap) {
        return {
          [verticalProperty]: horizontalGap,
          custom: {
            [verticalProperty]: customHorizontalGap,
          },
        };
      }
      if (horizontalGap === verticalGap && horizontalGap === GapValues.CUSTOM) {
        if (customHorizontalGapValue != customVerticalGapValue) {
          return {
            custom: {
              [verticalProperty]: customHorizontalGap,
            },
          };
        }
        return {};
      }
    },
    updateOuterGapLinkValue($event) {
      this.outerGapLinked = !this.outerGapLinked;
      if (!$event) {
        return;
      }

      let extraData = this.getGapValuesAtToggle('horizontalGap', 'verticalGap');
      let data = _.merge({}, data, extraData);

      this.setValue('', data);
    },
    updateInnerGapLinkValue($event) {
      this.innerGapLinked = !this.innerGapLinked;
      if (!$event) {
        return;
      }

      let extraData = this.getGapValuesAtToggle(
        'horizontalInnerGap',
        'verticalInnerGap',
      );
      let data = _.merge({}, data, extraData);

      this.setValue('', data);
    },
    updateGapType(path, value) {
      if (value === this.GapValues.CUSTOM) {
        let customPath = getCombinedPaths('custom', path);
        let data = {
          value: 0,
          unit: 'px',
        };
        this.setValue(customPath, data);
        return;
      }
      let data = {};
      if (path) {
        data = _.set({}, path, value);
      } else {
        data = value;
      }
      let customPath = getCombinedPaths('custom', path);
      let defaultValue = columnSpacingConfig.defaultCustomValue;
      _.set(data, customPath, defaultValue);
      this.setValue('', data);
    },
  },
};
</script>
<style>
.column-spacing-container {
  fill: #b9c8dd;
}
.column-spacing-container .active-link-symbol {
  fill: #1989fa;
}
</style>
