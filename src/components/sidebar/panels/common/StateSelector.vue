<template>
  <sidebar-layout-control control-spacing="extraLarge">
    <label slot="label">State</label>
    <select-control
      slot="control"
      :items="states"
      :value="value"
      @change="selectState($event)"/>
  </sidebar-layout-control>
</template>

<script>
import { states as allStates } from '@/common/node-structure/states';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControl from '@/components/controls/Select';

import _ from '@/common/utils/lodash';

export default {
  name: 'StateSelector',
  components: {
    SidebarLayoutControl,
    SelectControl,
  },

  props: {
    showStates: {
      type: Array,
      default() {
        return [];
      },
    },

    value: String,
  },
  data() {
    return {
      selected: '',
    };
  },

  computed: {
    statesById() {
      return _.keyBy(allStates, 'id');
    },

    states() {
      let states = _.map(this.showStates, state => {
        return this.statesById[state];
      });
      if (!states.length) {
        return [];
      }
      return [this.statesById['normal']].concat(states);
    },


  },

  watch: {
    value(value) {
      this.selected = value;
    },
  },

  methods: {
    selectState(state) {
      this.selected = state;
      this.$emit('change', state);
    },

    stateClasses(state) {
      let selected = this.selected == state.value;
      return [
        ['state-link', 'align-items-center', 'justify-content-around'],
        {
          'state-link-active': selected,
        },
      ];
    },
  },
};
</script>

<style scoped>
.states {
  padding-top: 10px;
  padding-bottom: 10px;
}

.state-link {
  background-color: #e3effd;
  height: 25px;
  width: 25px;
  padding: 5px;
  margin-right: 5px;
  cursor: pointer;
}

.state-link-active {
  background-color: #c0ccda;
}

.state-link-icon {
  font-size: 10px;
}
</style>
