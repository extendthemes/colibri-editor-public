<template>
  <div
    :style="computedPackagePickerContainerStyle"
    class="package-picker-container">
    <div
      v-for="(item,index) in packages"
      :key="index"
      :class="getPackageClasses(item)"
      @click="choosePackage(item)">
      <p>{{ formattedName(item) }}</p>
    </div>
  </div>
</template>

<script>
import IconPickerVirtualCollectionConfig from './IconPickerVirtualCollectionConfig';
import { PACKAGE_LABELS } from './IconPickerConstants';

export default {
  name: 'IconPickerPackagePicker',
  props: {
    packages: {
      type: Array,
      default() {
        return [];
      },
    },
    activePackage: String,
  },
  data() {
    return {
      IconPickerVirtualCollectionConfig,
    };
  },
  computed: {
    computedPackagePickerContainerStyle() {
      return {
        width: `${this.IconPickerVirtualCollectionConfig.width}px`,
      };
    },
  },
  methods: {
    choosePackage(packageName) {
      this.$emit('change', packageName);
    },
    getPackageClasses(packageName) {
      let classes = ['package'];

      if (packageName === this.activePackage) {
        classes.push('active-package');
      } else {
        classes.push('inactive-package');
      }

      return classes;
    },
    formattedName(packageName) {
      return PACKAGE_LABELS[packageName];
    },
  },
};
</script>

<style scoped>
.package-picker-container {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  background: #32c24d;
  padding: 10px;
  padding-top: 0px;
}

.package {
  cursor: pointer;
  padding: 5px 10px;
  font-size: 12px;
  line-height: 1.5;
  border-radius: 3px;
  margin: 3px;
  outline: none;
}

.package:hover {
  background-color: #e6e6e6;
  border-color: #adadad;
}

.active-package {
  color: #fff;
  background-color: #f04848;
  border-color: #ee3030;
}

.active-package:hover {
  color: black;
}

.inactive-package {
  color: #333;
  background-color: #fff;
  border-color: #ccc;
}

.package-picker-container p {
  margin: 0px;
}
</style>
