<template>
  <h-component>
    <div v-html="getLocalProp('content')"/>
  </h-component>
</template>

<script>
import ComponentBase from '@/page-components/base/ComponentBase';
import HComponent from '@/page-components/base/Component';

export default {
  name: 'ExternalContent',
  components: { HComponent },
  extends: ComponentBase,
};
</script>

<style scoped>
</style>
