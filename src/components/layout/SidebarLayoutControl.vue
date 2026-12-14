<template>
  <div :class="['h-row', 'no-gutters', 'sidebar-layout-control',{'sidebar-layout-control--with-separator': useSeparator} ]">
    <div class="h-col-12 sidebar-layout-control__content">
      <div
        v-if="checkIfSlotExist('label')"
        :class="['h-row', 'sidebar-layout-control__label-row', 'no-gutters', labelVerticalAlignClass]"
        :style="labelComputedStyle">
        <div class="h-col line-height-normal">
          <slot name="label"/>
        </div>
        <div
          v-if="checkIfSlotExist('labelRight')"
          :style="labelRightStyle"
          class="h-col-auto line-height-normal h-label-right">

          <slot name="labelRight"/>
        </div>

        <div
          v-for="(slotName, index) in rightSlotsNames"
          v-if="checkIfSlotExist(`labelRight${slotName}`)"
          :key="index"
          :style="labelRightStyle"
          class="h-col-auto line-height-normal">
          <slot :name="`labelRight${slotName}`"/>
        </div>


      </div>
      <div
        v-if="checkIfSlotExist('control')"
        :class="['h-row', 'sidebar-layout-control__control-row', 'no-gutters', controlVerticalAlignClass]"
        :style="controlComputedStyle">
        <div class="h-col line-height-normal">
          <slot name="control"/>
        </div>

        <div
          v-if="checkIfSlotExist('controlRight')"
          :style="controlRightStyle"
          class="h-col-auto line-height-normal">
          <slot name="controlRight"/>
        </div>

        <div
          v-for="(slotName, index) in rightSlotsNames"
          v-if="checkIfSlotExist(`controlRight${slotName}`)"
          :key="index"
          :style="controlRightStyle"
          class="h-col-auto line-height-normal">
          <slot :name="`controlRight${slotName}`"/>
        </div>

      </div>
      <div
        v-if="useSeparator"
        :style="separatorComputedStyle"
        class="h-row no-gutters sidebar-layout-control__separator-row"/>
    </div>
  </div>
</template>

<script>
import spacingConfig from './config/spacing';
import colorConfig from './config/colors';
import _ from '@/common/utils/lodash';

export default {
  name: 'SidebarLayoutControl',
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
    labelVerticalAlign: {
      type: String,
      default: 'center',
    },
    controlVerticalAlign: {
      type: String,
      default: 'center',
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
        marginBottom: '14px',
      };
    },
    separatorComputedStyle() {
      return {
        borderBottom: `1px solid ${colorConfig.separatorBorder}`,
        margin: '8px -20px 14px -20px',
      };
    },
    rightSlotsNames() {
      let result = [];

      for (let i = 0; i < this.numberOfRightSlots; i++) {
        result.push(i);
      }

      return result;
    },
    labelRightStyle() {
      let style = {};

      style = {
        ...style,
        ...this.getHorizontalSpacing(this.horizontalSpacing),
      };

      return style;
    },
    controlRightStyle() {
      let style = {};

      style = {
        ...style,
        ...this.getHorizontalSpacing(this.horizontalSpacing),
      };

      return style;
    },
    labelVerticalAlignClass() {
      return `align-items-${this.labelVerticalAlign}`;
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
      if (spacing === 0) {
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
<style scoped>
.line-height-normal {
  line-height: 1;
}

.h-label-right {
  max-width: 50%;
}
</style>
