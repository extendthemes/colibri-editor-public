<template>
  <div class="icon-picker-icon-list-container">
    <virtual-collection
      v-if="!collectionIsEmpty"
      :cell-size-and-position-getter="cellSizeAndPositionGetter"
      :collection="virtualCollectionData"
      :height="IconPickerVirtualCollectionConfig.height"
      :width="IconPickerVirtualCollectionConfig.width"
      :key="resetToken">
      <div
        slot="cell"
        slot-scope="props"
        class="packageContainer">
        <icon-with-name
          v-if="! props.data.isHeader"
          :name="props.data.id"
          :svg="svgIcons[props.data.id]"
          @change="setValue($event)"/>
        <icon-package-separator
          v-if="props.data.isHeader"
          :package-name="props.data.packageName"/>
      </div>
    </virtual-collection>
    <div
      v-if="collectionIsEmpty"
      :style="noIconsComputedStyle"
      class="no-icons-placeholder">
      No icons to display
    </div>
  </div>
</template>

<script>
import IconWithName from './IconWithName';
import IconPickerVirtualCollectionConfig from './IconPickerVirtualCollectionConfig';
import IconPackageSeparator from './IconPackageSeparator';

export default {
  name: 'IconPickerPackageIconList',
  components: {
    IconWithName,
    IconPackageSeparator,
  },
  data() {
    return {
      IconPickerVirtualCollectionConfig,
    };
  },
  props: {
    cellSizeAndPositionGetter: {},
    virtualCollectionData: {},
    svgIcons: {},
    resetToken: {
      default: Math.random(),
    },
  },
  computed: {
    collectionIsEmpty() {
      if (
        !this.virtualCollectionData ||
        this.virtualCollectionData.length === 0
      ) {
        return true;
      }

      return false;
    },
    noIconsComputedStyle() {
      return {
        width: `${IconPickerVirtualCollectionConfig.width}px`,
        height: `${IconPickerVirtualCollectionConfig.height}px`,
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
<style scoped>
.packageContainer {
  width: 100%;
  height: 100%;
}

.package-name {
  font-size: 2.6rem;
}

.icon-picker-icon-list-container > .vue-virtual-collection {
  overflow-y: auto;
  overflow-x: hidden;
}

.no-icons-placeholder {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 2rem;
}
</style>
