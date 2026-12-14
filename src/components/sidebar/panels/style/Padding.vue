<template>
  <sides-control
    :value="val"
    :units="paddingConfig.units"
    :units-options="paddingConfig.unitsOptions"
    label="Padding"
    @change="setValue('', $event)"
    @reset="handleReset('')"/>
</template>

<script>
import Sides from './Sides';
import SidesControl from '@/components/controls/SidesControl';
import paddingConfig from '@/common/node-structure/styles/padding';
import RootCommunicationMixin from '@/common/mixins/communications/root-communication';
import _ from '@/common/utils/lodash';

export default {
  name: 'Padding',
  components: {
    Sides,
    SidesControl,
  },
  mixins: [RootCommunicationMixin],
  props: {
    value: Object,
    default() {
      return {};
    },
  },
  data() {
    return {
      paddingConfig,
    };
  },
  computed: {
    val() {
      return _.merge({}, paddingConfig.default, this.value);
    },
  },
};
</script>
