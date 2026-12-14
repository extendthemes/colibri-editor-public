<template>
  <div class="icon-package-separator-container">
    <label class="icon-package-name">{{ formattedPackageName }}</label>
  </div>
</template>

<script>
import { PACKAGE_LABELS } from './IconPickerConstants';

export default {
  name: 'IconPackageSeparator',
  props: {
    packageName: {},
  },
  computed: {
    formattedPackageName() {
      return PACKAGE_LABELS[this.packageName];
    },
  },
};
</script>
<style scoped>
</style>
