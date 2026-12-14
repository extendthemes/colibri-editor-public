<template>
  <h-component>
    <span>archive</span>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';

const settings = {
  isLayout: true,
};
export default {
  name: 'HopArchive',
  components: { HComponent },
  extends: ComponentBase,
  ui: {
    menuComponent: false,
  },
  settings,
};
</script>
