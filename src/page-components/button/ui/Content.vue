<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName"
      class="first-el-collapse">
      <el-collapse-item
        title="Button Properties"
        name="buttonProperties">
        <sidebar-layout-control>
          <label slot="label">Text</label>
          <input-with-preserve-white-space
            slot="control"
            :value="getLocalProp('text')"
            :value-preserve-space="getLocalProp('preserveSpace.text')"
            @input="setLocalProp('text', handleEscapeContent($event))"
            @changePreserveSpace="setLocalProp('preserveSpace.text', $event)"/>
        </sidebar-layout-control>
        <link-control
          v-if="!isDynamic && !hasVideoAsParent"
          :value="getLocalProp('link')"
          @change="setPropFromChild('link', $event, {local : true})"/>

        <button-size :panels-data="panelsData"/>


        <pro-more-options
          :block="true"
          usource="button/icon"/>

        <horizontal-text-align
          v-if="!showButtonGroup"
          :value="getStyle('textAlign', '', groupOptions)"
          :layout-config="layoutConfigHorizontalAlign"
          label="Horizontal align"
          @change="setStyleFromChild('textAlign', $event, groupOptions)"/>

        <sidebar-layout-control
          v-if="!showButtonGroup && !isDynamic"
          label-spacing="none">
          <label slot="label"/>
          <sidebar-add-button
            slot="labelRight"
            @click="handleAddItem">
            Add button
          </sidebar-add-button>
        </sidebar-layout-control>
      </el-collapse-item>












    </el-collapse>

    <el-collapse
      v-if="showButtonGroup"
      :accordion="true"
      v-model="activeNameGroup">
      <el-collapse-item
        title="Button Group"
        name="buttonGroup">
        <group-section
          :node-model="model"
          :group-model="parentModel"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import InputWithDelay from '@/components/controls/InputWithDelay';
import LinkControl from '@/components/sidebar/panels/content/LinkControl';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import IconPicker from '@/components/controls/IconPicker';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import HorizontalTextAlign from '@/components/sidebar/panels/content/HorizontalTextAlign';
import SidebarAddButton from '@/components/controls/SidebarAddButton';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import GroupSection from '@/page-components/link/ui/GroupSection';
import _ from '@/common/utils/lodash';
import buttonConfig from '../config';
import HorizontalAlign from '@/components/sidebar/panels/content/HorizontalAlign';
import ButtonWidth from '@/page-components/button/content/ButtonWidth';
import HasVideoAsParentMixin from '@/page-components/video/mixins/has-video-as-parent';
import ProMixin from '@/common/mixins/pro-mixin';
import PropertyListMixin from '@/page-components/common/mixins/property-list';
import ButtonSize from '@/page-components/button/ui/components/ButtonSize';
import InputWithPreserveWhiteSpace from '@/components/controls/InputWithPreserveWhiteSpace';
import { escapeHtmlContent } from '@/common/utils/dom';
import ProMoreOptions from '@/components/controls/free/ProMoreOptions';

export default {
  name: 'ButtonUi',
  components: {
    ProMoreOptions,
    InputWithPreserveWhiteSpace,
    ButtonSize,
    GroupSection,
    SliderWithUnit,
    SidebarAddButton,
    HorizontalTextAlign,
    TextAlignUiWrapper,
    InputWithDelay,
    LinkControl,
    SidebarLayoutControl,
    IconPicker,
    HorizontalAlign,
    ButtonWidth,
  },
  extends: ContentBasePanel,
  mixins: [HasVideoAsParentMixin, ProMixin, PropertyListMixin],
  data() {
    return {
      activeName_: 'buttonProperties',
      activeNameGroup: 'buttonGroup',
      buttonConfig,
    };
  },
  computed: {
    layoutConfigHorizontalAlign() {
      if (this.isDynamic) {
        return {
          last: { controlSpacing: 'none' },
        };
      }
      return { last: { controlSpacing: 'large' }, useSeparator: true };
    },
    isDynamic() {
      return false;
    },
    labelSpacingDisplayIcon() {
      if (this.showButtonGroup) {
        if (this.getProp('showIcon')) {
          return 'large';
        }
        return 'none';
      }
      return 'large';
    },
    labelSpacingGaEvent() {
      if (this.showButtonGroup) {
        if (this.getProp('sendGAEvent')) {
          return 'large';
        }
        return 'none';
      }
      return 'large';
    },
    controlSpacingIcon() {
      if (this.showButtonGroup) {
        return 'none';
      }
      return 'large';
    },
    showButtonGroup() {
      if (this.isDynamic) {
        return false;
      }
      if (this.parentModel.children.length > 1) {
        return true;
      }
      return false;
    },
    groupOptions() {
      return { nodeId: this.parentModel.id, styledComponent: '' };
    },
    groupChild() {
      return _.get(this.parentModel, 'children[0]', {});
    },
  },
  methods: {
    handleEscapeContent(content) {
      return escapeHtmlContent(content);
    },

    handleAddItem() {
      this.$store.dispatch('page/ADD_NODE', {
        name: 'hop-button',
        parentId: this.parentModel.id,
      });
    },
  },
};
</script>
