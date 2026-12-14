<template>
  <h-component
    :class="mappedClasses['root']"
    :root="true"
    tag="div">
    <link-wrapper
      v-bind="linkAttributes"
      @click="handleLinkClickEvent">
      <svg-icon
        :name="getLocalProp('name')"
        :type="getLocalProp('type')"
        :class="mappedClasses['icon']"/>
    </link-wrapper>
  </h-component>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import IconContainer from '../common/icon/IconContainer';
import LinkWrapper from '@/page-components/common/LinkWrapper';
import SvgIcon from '@/page-components/common/icon/SvgIcon';
import RedirectMixin from './mixins/redirect';
import settings from './settings';

export default {
  name: 'HopIcon',
  block: 'icon',
  components: {
    SvgIcon,
    HComponent,
    LinkWrapper,
    IconContainer,
  },
  extends: ComponentBase,
  mixins: [RedirectMixin],
  data() {
    return {
    };
  },
  computed: {
    mappedClasses() {
      return {
        root: this.b(),
        icon: [this.b('icon'), this.styledComponentGeneratedClasses('icon')],
      };
    },
    iconBigContainerClasses() {
      let baseClasses = ['d-flex'];
      return baseClasses;
    },
  },
  methods: {
    handleLinkClickEvent(event) {
      if (!this.isPreview) {
        event.preventDefault();
      }
    },
  },
  settings,
};
</script>
