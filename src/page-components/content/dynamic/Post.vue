<template>
  <h-component>
    <span>post</span>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';

const settings = {
  isLayout: true,
};
export default {
  name: 'HopPost',
  components: { HComponent },
  extends: ComponentBase,
  ui: {
    menuComponent: false,
  },
  settings,
};
</script>
