<template>
  <span
    :class="mappedClasses['outer']"
    :root="false">
    <h-component
      :class="mappedClasses['root']"
      v-bind="linkAttributes"
      h-use-smooth-scroll="true"
      tag="a"
      @click="handleLinkClickEvent">
      <svg-icon
        v-if="getProp('iconPosition')==='before'&&getProp('showIcon') && getLocalProp('iconName')"
        :class="mappedClasses['icon']"
        :name="getLocalProp('iconName')"
        :type="getLocalProp('iconType')"/>

      <span v-html="text"/>

      <svg-icon
        v-if="getProp('iconPosition')==='after'&&getProp('showIcon')&& getLocalProp('iconName')"
        :class="mappedClasses['icon']"
        :name="getLocalProp('iconName')"
        :type="getLocalProp('iconType')"/>
    </h-component>
  </span>
</template>

<script>
import ComponentBase from '@/page-components/base/ComponentBase';
import HComponent from '@/page-components/base/Component';
import IconContainer from '@/page-components/common/icon/IconContainer';
import SvgIcon from '@/page-components/common/icon/SvgIcon';
import horizontalAlignConfig from '@/common/node-structure/props/horizontal-align';
import RedirectMixin from '@/page-components/icon/mixins/redirect';
import { ButtonSettings } from '@/page-components/button/settings';
import { preserveTextWhiteSpace } from '@/common/utils';

export default {
  block: 'button',
  name: 'HopButton',
  components: {
    SvgIcon,
    HComponent,
    IconContainer,
  },
  extends: ComponentBase,
  mixins: [RedirectMixin],
  computed: {
    text() {
      let text = this.getLocalProp('text');
      if (this.getLocalProp('preserveSpace.text')) {
        return preserveTextWhiteSpace(text);
      }
      return text;
    },
    mappedClasses() {
      return {
        outer: [
          this.b('outer'),
          this.styledComponentGeneratedClasses('outer'),
          'd-inline-flex',
        ],
        root: ['d-flex', 'w-100', 'align-items-center', this.b()].concat(
          this.horizontalAlignClasses,
        ),
        icon: [this.b('icon'), this.styledComponentGeneratedClasses('icon')],
      };
    },

    horizontalAlignClasses() {
      let alignByMediaWithDefaults = this.getPropByMedia('horizontalAlign');

      let horizontalAlignClasses = horizontalAlignConfig.computeHorizontalAlignClasses(
        alignByMediaWithDefaults,
      );

      return horizontalAlignClasses;
    },
  },
  methods: {
    handleLinkClickEvent(event) {
      if (!this.isPreview) {
        event.preventDefault();
      }
    },
  },
  settings: ButtonSettings,
};
</script>
