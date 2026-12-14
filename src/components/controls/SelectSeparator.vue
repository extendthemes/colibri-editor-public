<template>
  <el-select
    :size="size"
    :value="value"
    :disabled="disabled"
    placeholder="Select"
    class="select-separator"
    popper-class="select-separator-dropdown"
    @change="change">

    <el-option
      v-for="item in items"
      :key="item.value"
      :disabled="proItemOnFree(item)"
      :class="proItemOnFreeClass(item)"
      :label="item.label"
      :value="item.value">
      <el-tooltip
        v-model="tooltipModel[item.value]"
        :content="item.label">
        <div
          class="select-separator-svg-container"
          @mouseleave="handleSeparatorMouseLeave(item)">

          <svg-separator-component
            :svg-string="svgSeparators[item.value]"
            :svg-container-style="svgContainerStyle"
            :svg-style="svgStyle"/>
        </div>
      </el-tooltip>
    </el-option>

    <slot/>
  </el-select>
</template>

<script>
import SvgSeparatorComponent from '@/page-components/common/separator/SvgSeparatorComponent';
import svgSeparators from '@/assets/separators/svg-separators';
import ProMixin from '@/common/mixins/pro-mixin';

export default {
  name: 'SelectSeparator',
  components: {
    SvgSeparatorComponent,
  },
  mixins: [ProMixin],
  props: {
    items: Array,
    value: String,
    size: String,
    disabled: Boolean,
    optionsType: {
      type: String,
      default: 'string',
    },
    separatorWidth: {
      type: [String, Number],
      default: '225',
    },
    separatorHeight: {
      type: [String, Number],
      default: '30',
    },
    position: {
      type: String,
      default: 'top',
    },
  },
  data() {
    return {
      svgSeparators,
      tooltipModel: {},
    };
  },
  computed: {
    hasDefaultSlot() {
      return !!this.$slots.default;
    },
    svgContainerStyle() {
      return {
        width: '100%',
        display: 'flex',
        height: '100%',
        alignItems: 'center',
      };
    },
    svgStyle() {
      let style = {
        width: '100%',
        height: '30px',
      };
      if (this.position === 'bottom') {
        style['transform'] = 'rotateX(180deg)';
      }

      return style;
    },
  },
  methods: {
    handleSeparatorMouseLeave(item) {
      _.set(this.tooltipModel, item.value, false);
    },
    change($event) {
      this.$emit('change', $event);
    },
  },
};
</script>

<style scoped>
</style>
