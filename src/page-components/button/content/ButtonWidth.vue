<template>
  <div>
    <sidebar-layout-control
      v-bind="widthTypeLayoutConfig">
      <label slot="label">{{ label }}</label>
      <select-control
        slot="control"
        :value="type"
        :items="buttonWidthConfig.widthOptions"
        @change="setTypeValue($event)"/>
    </sidebar-layout-control>

    <slider-with-unit
      v-show="showCustomWidthSlider"
      :value="getStyle('width', {}, storeOptions)"
      :unit-options="buttonWidthConfig.widthUnits"
      :slider-limit-by-unit="buttonWidthConfig.widthUnitsOptions"
      :layout-config="customWidthLayoutConfig"
      label="Width"
      @change="setStyleFromChild('width', $event, storeOptions)"/>

  </div>
</template>

<script>
import SelectControl from '@/components/controls/Select';
import buttonWidthConfig from '@/page-components/button/content/button-width';
import RootCommunication from '@/common/mixins/communications/root-communication';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';
import SidebarLayoutSeparator from '@/components/layout/SidebarLayoutSeparator';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import _ from '@/common/utils/lodash';

export default {
  name: 'ButtonWidth',
  components: {
    SelectControl,
    SliderWithUnit,
    SidebarLayoutControl,
    SidebarLayoutSeparator,
  },
  extends: ContentBasePanel,
  mixins: [RootCommunication, SidebarLayoutMixin],
  props: {
    type: {
      type: String,
      default: null,
    },
    storeOptions: {
      type: Object,
      default() {
        return {};
      },
    },
    label: {
      default: 'Width',
    },
    layoutConfig: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  data() {
    return {
      buttonWidthConfig,
    };
  },
  computed: {
    showCustomWidthSlider() {
      return this.type === 'custom';
    },
    widthTypeLayoutConfig() {
      if (this.showCustomWidthSlider) {
        return this.getLayoutData('internal');
      }

      return {
        ...this.getLayoutData('last'),
        ...this.getLayoutData('useSeparator'),
      };
    },
    customWidthLayoutConfig() {
      return {
        last: this.getLayoutData('last'),
        useSeparator: this.getLayoutData('useSeparator'),
      };
    },
  },
  methods: {
    setTypeValue(value) {
      if (value === 'fitToContent') {
        this.setStyle('width', null, {
          unset: true,
          ...this.storeOptions,
        });
      }
      this.$emit('changeType', value);
    },
  },
};
</script>
