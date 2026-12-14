<template>
  <div class="d-flex">
    <div
      class="icon-picker-square"
      @click="popOver">
      <svg-icon
        :svg-id="value"
        :svg="activeIcon"
        width="75px"
        height="75px"/>
    </div>

    <div class="icon-info-square">
      <label class="label-icon-title">Icon name</label>
      <label class="label-icon-text">{{ iconName }}</label>
      <label class="label-icon-title">Icon library</label>
      <label class="label-icon-text">{{ iconLibrary }}</label>
      <a
        class="sidebar-link-button typography-left-button"
        @click="popOver">
        Change
      </a>
      <a
        v-show="showRemoveButton"
        class="sidebar-link-button typography-left-button"
        @click="removeIcon">
        Remove
      </a>
    </div>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import SelectControl from './Select';
import SelectControlOld from './SelectOld';
import SvgIcon from '../../common/components/SvgIcon';
import IconWithName from './icon-picker/IconWithName';
import IconPickerPackageIconList from './icon-picker/IconPickerPackageIconList';
import InputWithDelay from './InputWithDelay';
import IconPickerPackagePicker from './icon-picker/IconPickerPackagePicker';
import { PACKAGE_LABELS } from './icon-picker/IconPickerConstants';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import changeCase from 'change-case';

export default {
  name: 'IconPicker',
  components: {
    SidebarLayoutControl,
    SidebarLayoutContainer,
    SelectControlOld,
    IconPickerPackagePicker,
    SelectControl,
    SvgIcon,
    IconWithName,
    IconPickerPackageIconList,
    InputWithDelay,
  },
  props: {
    value: {
      type: String,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    defaultPackageName: {
      type: String,
      default: 'all',
    },
    showRemoveButton: {
      type: Boolean,
      default: false,
    },
  },

  data() {
    return {
      show: false,
    };
  },
  computed: {
    icons() {
      return this.$store.getters['site/ALL_SVG_ICONS'];
    },
    iconLibrary() {
      if (this.value) {
        return PACKAGE_LABELS[this.value.split('/')[0]];
      }
    },
    iconName() {
      if (this.value) {
        let originalText = this.value.split('/')[1];
        let titledCased = changeCase.titleCase(originalText);
        if (!_.isEmpty(titledCased)) {
          return titledCased;
        }
        return originalText;
      }
    },
    activeIcon() {
      if (this.value) {
        let icon = this.icons[this.value];
        return icon;
      }
    },
  },
  methods: {
    popOver() {
      this.$store.dispatch(`ui/iconPickerOptions`, {
        el: this.$el,
        value: this.value,
        setValue: this.setValue,
        defaultPackageName: this.defaultPackageName,
      });
    },
    setValue(newValue) {
      this.$emit('change', newValue);
    },
    removeIcon(event) {
      event.stopPropagation();
      this.$emit('change', '');
    },
  },
};
</script>

<style scoped>
.label-icon-text {
  height: 14px;
  font-size: 12px;
  line-height: 1.17;
  color: #606266;
  font-weight: 300;
}
.label-icon-title {
}
.icon-info-square > a {
  display: inline-block;
  margin-top: 9px;
  margin-right: 4px;
}
.icon-info-square > label {
  display: block;
  margin-bottom: 5px;
}
.icon-info-square {
  margin-left: 10px;
  display: block;
}

.icon-picker-square {
  position: relative;
  width: 100px;
  height: 100px;
  border: 1px solid #03a9f4;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background-color: #f2fafe;
  fill: #03a9f4;
}
</style>
