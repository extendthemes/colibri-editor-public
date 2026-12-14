<template>
  <h-component
    :class="outerClasses"
    :root="false"
    :container="false"
    name="outer">
    <h-component
      :is-preview="isPreview + ''"
      :container="true"
      :runtime-components="runtimeComponentsList"
      :class="innerClasses">
      <slot
        v-if="type.icon"
        name="icon"/>
      <slot
        v-if="type.button"
        name="button"/>
    </h-component>
  </h-component>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import _ from '@/common/utils/lodash';
import settings from './settings';
import { PROPERTIES } from '@/page-components/scroll-to';
const PROPS = PROPERTIES.PROPS;

export default {
  name: 'ScrollToButton',
  components: {
    HComponent,
  },
  extends: ComponentBase,
  computed: {
    type() {
      return this.getType(this.getProp('type'));
    },
    selectedNodeId() {
      return _.get(this.$store.getters['page/selectedNodeModel'], 'id');
    },
    showAnimation() {
      return (
        (this.selectedNodeId !== _.get(this.model, 'id') && !this.isPreview) ||
        this.isPreview
      );
    },
    runtimeComponentsList() {
      return ['scrollto'];
    },
    runtimeComponents() {
      let data = { data: this.scrollToScriptData };
      return { scrollto: data };
    },
    scrollToScriptData() {
      return {
      };
    },
    innerClasses() {
      return ['h-scroll-to__inner'].concat(this.innerCLassesHook);
    },
    innerCLassesHook() {
      return [];
    },
    outerClassesHook() {
      return [];
    },
    outerClasses() {
      let classes = [
        'h-scroll-to__outer',
        'd-flex',
        'justify-content-center',
      ].concat(this.outerClassesHook);
      let animation = this.getProp('animation');
      if (animation && this.showAnimation) {
        classes.push(animation);
      }

      return classes;
    },
    nrOfIconChildren() {
      return _.get(this.model, 'slots.icon.length', 0);
    },
    nrOfButtonChildren() {
      return _.get(this.model, 'slots.button.length', 0);
    },
  },
  watch: {
    nrOfIconChildren(value) {
      if (value === 0 && this.type.icon) {
        this.delete();
      }
    },
    nrOfButtonChildren(value) {
      if (value === 0 && this.type.button) {
        this.delete();
      }
    },
  },
  methods: {
    getType(type) {
      const TYPE_VALUES = PROPS.TYPE.VALUES;
      return {
        icon: TYPE_VALUES.ICON === type,
        button: TYPE_VALUES.BUTTON === type,
      };
    },
    canSelect() {
      return false;
    },
  },
  settings,
};
</script>
