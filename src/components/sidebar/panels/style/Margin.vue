<template>
  <sides-control
    :value="val"
    :units="marginConfig.units"
    :units-options="marginConfig.unitsOptions"
    :layout-config="{last: {controlSpacing: 'none'}}"
    label="Margin"
    @change="setValue('', $event)"
    @reset="handleReset('')"/>
</template>

<script>
import Sides from './Sides';
import SidesControl from '@/components/controls/SidesControl';
import marginConfig from '@/common/node-structure/styles/margin';
import RootCommunicationMixin from '@/common/mixins/communications/root-communication';
import _ from '@/common/utils/lodash';

export default {
  name: 'Margin',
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
      marginConfig,
    };
  },
  computed: {
    val() {
      return _.merge({}, marginConfig.default, this.value);
    },
  },
};
</script>
