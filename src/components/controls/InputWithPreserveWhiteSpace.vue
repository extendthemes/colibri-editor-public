<template>
  <div>
    <el-popover
      ref="settings"
      placement="right-start"
      title=""
      width="300"
      trigger="click"
      popper-class="sidebar-popover-container">
      <sidebar-layout-control label-spacing="none">
        <label slot="label">Preserve whitespace</label>
        <el-switch
          slot="labelRight"
          :value="valuePreserveSpace"
          @change="$emit('changePreserveSpace', $event)"/>
      </sidebar-layout-control>
    </el-popover>
    <input-with-delay
      :value="value"
      :clearable="clearable"
      :placeholder="placeholder"
      :disabled="disabled"
      :type="type"
      :rows="rows"
      :suffix-icon="suffixIcon"
      @input="$emit('input', $event)">
      <h-button
        v-popover:settings
        slot="append"
        title="Target settings"
        icon="el-icon-setting"/>
    </input-with-delay>
  </div>
</template>

<script>
import HButton from '@/components/controls/Button';
import InputWithDelay from '@/components/controls/InputWithDelay';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
export default {
  name: 'InputWithPreserveWhiteSpace',
  components: { SidebarLayoutControl, InputWithDelay, HButton },
  props: {
    valuePreserveSpace: {
      type: Boolean,
      default: false,
    },
    value: {},
    delay: {},
    rows: {},
    clearable: {},
    placeholder: {},
    disabled: {},
    suffixIcon: {},
    type: {},
  },
};
</script>
