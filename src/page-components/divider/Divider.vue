<template>
  <h-component 
    :class="mappedClasses['root']"
    tag="div">
    <h-component
      :root="false"
      :class="mappedClasses['line']"
      tag="span"
      name="line"/>
    <svg-icon
      v-if="getProp('type')==='icon'"
      :class="mappedClasses['icon']"
      :name="getLocalProp('iconName')"
      :type="getLocalProp('iconType')"/>
    <h-component
      v-if="getProp('type')==='icon'"
      :root="false"
      :class="mappedClasses['line']"
      tag="span"
      name="line"/>
  </h-component>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import IconContainer from '@/page-components/common/icon/IconContainer';
import { dividerDefaultStructure as nodeStructure } from '@/page-components/divider/defaults';
import SvgIcon from '@/page-components/common/icon/SvgIcon';
import styledComponents from './styled-components';

const settings = {
  presets: true,
  styledComponents,
  nodeStructure,
};
export default {
  name: 'Divider',
  block: 'divider',
  components: {
    SvgIcon,
    HComponent,
    IconContainer,
  },
  extends: ComponentBase,
  computed: {
    mappedClasses() {
      return {
        root: this.b(),
        icon: [this.b('icon'), this.styledComponentGeneratedClasses('icon')],
        line: [this.b('line'), this.styledComponentGeneratedClasses('line')],
      };
    },
  },
  settings,
};
</script>
