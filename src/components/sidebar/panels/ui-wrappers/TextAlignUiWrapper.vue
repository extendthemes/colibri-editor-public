<template functional>
  <horizontal-text-align
    v-bind="props"
    :value="parent.getStyle('textAlign', '', props.options)"
    :layout-config="props.layoutConfig"
    :justify="props.justify"
    :label="props.label"
    @change="parent.setStyleFromChild('textAlign', $event, props.options)"/>
</template>

<script>
import HorizontalTextAlign from '@/components/sidebar/panels/content/HorizontalTextAlign';
import Vue from 'vue';
import ChildCommunication from '@/common/mixins/communications/child-communication';
Vue.component('HorizontalTextAlign', HorizontalTextAlign);

export default {
  functional: true,
  components: { HorizontalTextAlign },
  mixins: [ChildCommunication],
  props: {
    justify: {
      type: Boolean,
      default: false,
    },
    label: {
      type: String,
      default: 'Horizontal align',
    },
    layoutConfig: Object,
    path: {
      type: String,
      default: '',
    },
    options: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
};
</script>
