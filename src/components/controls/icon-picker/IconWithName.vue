<template>
  <div>
    <el-tooltip
      :content="iconName"
      :enterable="false"
      effect="dark"
      placement="top">
      <div
        class="icon-with-name-container"
        @click="setValue(name)">
        <svg-icon
          :svg-id="name"
          :svg="svg"
          :style="svgIconStyle"
          width="25px"
          height="25px"/>
      </div>
    </el-tooltip>
  </div>
</template>


<script>
import _ from '@/common/utils/lodash';
import SvgIcon from '@/common/components/SvgIcon';
import IconPickerVirtualCollectionConfig from './IconPickerVirtualCollectionConfig';
import changeCase from 'change-case';

export default {
  name: 'IconWithName',
  components: {
    SvgIcon,
  },
  props: {
    name: {},
    svg: {},
  },
  data() {
    return {
      IconPickerVirtualCollectionConfig,
    };
  },
  computed: {
    iconName() {
      let originalText = this.name.split('/')[1];
      let titledCased = changeCase.titleCase(originalText);

      if (!_.isEmpty(titledCased)) {
        return titledCased;
      }
      return originalText;
    },
    iconContainerComputedStyle() {
      return {
        width: IconPickerVirtualCollectionConfig.width,
        height: IconPickerVirtualCollectionConfig.height,
      };
    },
    svgIconStyle() {
      return {
        margin: 'auto',
      };
    },
  },
  methods: {
    setValue(newValue) {
      this.$emit('change', newValue);
    },
  },
};
</script>

<style lang="scss" scoped>
.icon-with-name-container {
  fill: $theme-controls-primary-color;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-direction: column;
  cursor: pointer;
  height: 100%;
  width: 100%;
  border-radius: 3px;
  font-weight: 500;
}
.icon-with-name-container:hover {
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06);
  background-color: white;
}


</style>
