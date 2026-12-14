<template>
  <h-component/>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import { spacerDefaultStructure as nodeStructure } from './defaults';

const settings = {
  states: [],
  nodeStructure,
};

export default {
  name: 'Spacer',
  components: {
    HComponent,
  },
  extends: ComponentBase,
  settings,
};
</script>
