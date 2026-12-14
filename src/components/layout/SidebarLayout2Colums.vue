<template>
  <div class="h-row sidebar-layout-control sidebar-2-columns">
    <div class="h-col-12">
      <div class="h-row no-margin">
        <div
          :style="controlComputedStyle"
          class="h-col line-height-normal control-column">
          <div :style="labelComputedStyle">
            <slot name="column1Label"/>
          </div>
          <slot name="column1Content"/>
        </div>

        <div
          :style="controlComputedStyle"
          class="h-col line-height-normal control-column">
          <div :style="labelComputedStyle">
            <slot name="column2Label"/>
          </div>
          <slot name="column2Content"/>
        </div>
      </div>
    </div>

    <div
      v-if="useSeparator"
      :style="separatorComputedStyle"
      class="h-row no-gutters"/>
  </div>

</template>

<script>
import spacingConfig from './config/spacing';
import colorConfig from './config/colors';
import _ from '@/common/utils/lodash';

export default {
  name: 'SidebarLayout2Columns',
  props: {
    labelSpacing: {
      type: String,
      default: 'medium',
    },
    controlSpacing: {
      type: String,
      default: 'large',
    },
    useSeparator: {
      type: Boolean,
      default: false,
    },
    horizontalSpacing: {
      type: String,
      default: 'medium',
    },
  },
  data() {
    return {
      numberOfRightSlots: 5,
    };
  },
  computed: {
    labelComputedStyle() {
      let style = {};
      if (this.useSeparator && !this.$slots.control) {
        style = {
          ...style,
          ...this.separatorControlStyle,
        };
      } else {
        style = {
          ...style,
          ...this.getVerticalSpacing(this.labelSpacing),
        };
      }
      return style;
    },
    controlComputedStyle() {
      let style = {};
      if (this.useSeparator) {
        style = {
          ...style,
          ...this.separatorControlStyle,
        };
      } else {
        style = {
          ...style,
          ...this.getVerticalSpacing(this.controlSpacing),
        };
      }

      return style;
    },
    separatorControlStyle() {
      return {
        paddingBottom: '14px',
      };
    },
    separatorComputedStyle() {
      return {
        borderBottom: `1px solid ${colorConfig.separatorBorder}`,
        margin: '8px -12px 22px -12px',
        marginLeft: '-20px',
        marginRight: '-20px',
      };
    },

    controlVerticalAlignClass() {
      return `align-items-${this.controlVerticalAlign}`;
    },
  },
  methods: {
    getVerticalSpacing(value) {
      let style = {};
      let spacing = _.get(spacingConfig, value);
      if (spacing === 0) {
        return style;
      }
      style.marginBottom = `${spacing}px`;

      return style;
    },
    getHorizontalSpacing(spacingName) {
      let style = {};
      let spacing = _.get(spacingConfig, spacingName);
      if (spacing == 0) {
        return style;
      }
      style.marginLeft = `${spacing}px`;

      return style;
    },
    checkIfSlotExist(slotName) {
      return !!this.$slots[slotName];
    },
  },
};
</script>
<style>
.sidebar-2-columns .image-preview {
  max-height: 100px !important;
}
</style>
<style scoped>
.line-height-normal {
  line-height: 1;
}

.no-margin {
  margin: 0;
}

.control-column {
  padding-left: 8px;
  padding-right: 8px;
}

.control-column:first-of-type {
  padding-left: 0px;
}

.control-column:last-of-type {
  padding-right: 0px;
}
</style>
