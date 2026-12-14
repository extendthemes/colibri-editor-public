<template>
  <div >

    <sidebar-layout-control >
      <select-control
        slot="control"
        :value="separatorPosition"
        :items="selectOptions"
        @change="setOption($event)"/>
    </sidebar-layout-control>

    <separator
      v-if="separatorPosition === 'top'"
      :value="separatorTop"
      :position="separatorPosition"
      @change="$emit('changeSeparatorTop', $event)"/>

    <separator
      v-if="separatorPosition === 'bottom'"
      :position="separatorPosition"
      :value="separatorBottom"
      @change="$emit('changeSeparatorBottom', $event)"/>

  </div>
</template>

<script>
import Separator from '@/components/sidebar/panels/style/Separator';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';

const selectOptions = [
  { value: 'bottom', label: 'Bottom' },
  { value: 'top', label: 'Top' },
];

export default {
  name: 'ShapeDividers',
  components: {
    Separator,
    SidebarLayoutControl,
  },
  props: {
    separatorTop: {},
    separatorBottom: {},
  },
  data() {
    return {
      selectOptions,
      separatorPosition: 'bottom',
    };
  },
  methods: {
    setOption($event) {
      this.separatorPosition = $event;
    },
  },
};
</script>
