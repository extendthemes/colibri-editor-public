<template>
  <sidebar-layout-control
    :use-separator="getLayoutData('useSeparator')"
    :label-spacing="getLayoutData('last.labelSpacing')"
    :control-spacing="getLayoutData('last.controlSpacing')">
    <label slot="label">{{ label }}</label>
    <units
      v-if="showUnits"
      slot="labelRight"
      :items="units"
      :value="selectedUnit"
      @change="setUnit($event)"/>
    <div
      slot="control"
      class="sides-control">
      <div class="h-row no-gutters">
        <div
          v-for="(side, index) in sides"
          :key="side.name"
          class="h-col side-control d-flex flex-column align-items-center">
          <numeric
            :ref="`sideInput${index}`"
            :class="['side-element', {'side-element-first-child': index === 0}]"
            :value="getValue(`[${side.name}].value`)"
            :min="currentUnitsOptions.min"
            :value-can-be-empty="valueCanBeEmpty"
            :max="currentUnitsOptions.max"
            :step="currentUnitsOptions.step"
            @blur="debounceOnChangeFocus"
            @focus="debounceOnChangeFocus"
            @change="setSideValue(side.name, $event)"
            @input="setSideValue(side.name, $event)"/>
          <label>
            {{ side.label }}
            <el-tooltip
              v-if="side.tooltip"
              :content="side.tooltip">
              <svgicon
                name="font-awesome/question-circle-solid"
                class="sides-control__label-info"
                width="10"
                height="10"/>
            </el-tooltip>
          </label>
        </div>

        <el-button-group>
          <h-button
            :class="[
              {'is-selected': sidesAreLinked},
              'side-element',
              'side-control-button',
              'side-link-button',
              'd-flex',
              'align-items-center',
              'justify-content-center'
            ]"
            @click="handleChangeLinked">
            <svgicon
              :width="linkIconSize"
              :height="linkIconSize"
              name="font-awesome/link-symbol"/>
          </h-button>

          <h-button
            tooltip="Reset Value"
            class="side-element side-element-last-child side-control-button side-reset-button d-flex align-items-center
                                    justify-content-center"
            @click="reset">
            <svgicon
              :width="resetIconSize"
              :height="resetIconSize"
              name="font-awesome/times-circle"/>
          </h-button>
        </el-button-group>
      </div>
    </div>
  </sidebar-layout-control>

</template>

<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import ChildCommunicationMixin from '@/common/mixins/communications/child-communication';
import Units from '@/components/controls/Units';
import _ from '@/common/utils/lodash';
import '@/assets/sidebar-vue-svg-icons/font-awesome/times-circle';
import HButton from '@/components/controls/Button';
import Numeric from '@/components/controls/Numeric';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';

export default {
  name: 'SidesControl',
  components: {
    SidebarLayoutControl,
    Units,
    HButton,
    Numeric,
  },
  mixins: [ChildCommunicationMixin, SidebarLayoutMixin],
  props: {
    sides: {
      type: Array,
      default() {
        return [
          { label: 'Top', name: 'top' },
          { label: 'Right', name: 'right' },
          { label: 'Bottom', name: 'bottom' },
          { label: 'Left', name: 'left' },
        ];
      },
    },
    label: {
      type: String,
      default: '',
    },
    value: {
      type: Object,
      default() {
        return {};
      },
    },
    units: {
      type: Array,
      default() {
        return [];
      },
    },
    unitsOptions: {
      type: Object,
      default() {
        return {};
      },
    },
    layoutConfig: {
      type: Object,
      default() {
        return {};
      },
    },
    valueCanBeEmpty: {},
  },
  data() {
    return {
      focused: false,
      debouncedUpdateLocalValue: null,
      debounceOnChangeFocus: null,
      localValue: {},
      resetIconSize: '15',
      linkIconSize: '16',
      sidesAreLinked: true,
    };
  },
  computed: {
    showUnits() {
      if (Array.isArray(this.units) && this.units.length > 1) {
        return true;
      }

      return false;
    },
    selectedUnit() {
      let unit = null;
      _.each(this.localValue, (data, name) => {
        unit = data.unit;
      });

      return unit;
    },
    currentUnitsOptions() {
      return _.get(this.unitsOptions, this.selectedUnit, {});
    },

  },
  watch: {
    value(value, oldValue) {
      this.updateLocalValue(value, oldValue);
      if (this.focused) {
        this.debouncedUpdateLocalValue(value, oldValue);
      } else {
        this.updateLocalValue(value, oldValue);
        this.setInitialLinkedStatus();
      }
    },
  },
  created() {
    this.debounceOnChangeFocus = _.debounce(this.onChangeFocus, 100);
    this.debouncedUpdateLocalValue = _.debounce(this.updateLocalValue, 2000);
  },
  mounted() {
    this.updateLocalValue(this.value, null);
    this.setInitialLinkedStatus();
  },
  methods: {
    updateLocalValue(value, oldValue) {
      if (_.isEqual(value, oldValue)) {
        return;
      }
      let localValue = {};
      this.sides.forEach(side => {
        _.set(localValue, side.name, _.get(value, side.name));
      });

      this.localValue = localValue;
    },
    sidesInputsAreInvalid() {
      return this.sides.some((side, index) => {
        const vInput = this.$refs[`sideInput${index}`][0];
        return !vInput.inputIsValid;
      });
    },
    setUnit(newUnitValue) {
      let sidesCopy = _.cloneDeep(this.localValue);
      _.each(sidesCopy, (value, name) => {
        sidesCopy[name].value = '';
        sidesCopy[name].unit = newUnitValue;
      });
      this.$emit('change', sidesCopy);
    },

    setSideValue(sideName, sideValue) {
      let sidesCopy = _.cloneDeep(this.localValue);

      if (this.sidesAreLinked) {
        _.each(sidesCopy, (value, name) => {
          sidesCopy[name].value = sideValue;
        });
      } else {
        sidesCopy[sideName].value = sideValue;
      }
      this.localValue = sidesCopy;

      this.$emit('change', sidesCopy);
    },
    handleChangeLinked() {
      this.sidesAreLinked = !this.sidesAreLinked;
    },
    setInitialLinkedStatus() {
      this.sidesAreLinked = this.sidesValueAreEqual();
    },
    sidesValueAreEqual() {
      if (!this.sidesAreLinked && this.sidesInputsAreInvalid()) {
        return false;
      }
      let sidesAreEqual = true;
      let sides = _.cloneDeep(this.localValue);
      let index = 0;
      let lastSideValue = null;
      _.each(sides, (value, name) => {
        if (index === 0) {
          index++;
          lastSideValue = sides[name].value;
          return;
        }
        if (lastSideValue !== sides[name].value) {
          sidesAreEqual = false;
        }
      });

      return sidesAreEqual;
    },

    onChangeFocus() {
      let focused = false;

      for (let index = 0; index < this.sides.length; index++) {
        focused = focused || this.$refs[`sideInput${index}`][0].isFocused();
        if (focused) {
          break;
        }
      }
      this.focused = focused;
      if (!this.focused) {
        this.setInitialLinkedStatus();
      }
    },

    reset() {
      this.$emit('reset');
      this.$nextTick(() => {
        this.setInitialLinkedStatus();
      });
    },
  },
};
</script>
<style scoped>
</style>
