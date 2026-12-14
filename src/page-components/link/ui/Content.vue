<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName"
      class="first-el-collapse">
      <el-collapse-item
        title="Link Properties"
        name="linkProperties">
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
          :value="getLocalProp('link')"
          @change="setPropFromChild('link', $event, {local : true})"/>
        <sidebar-layout-control :label-spacing="labelSpacingDisplayIcon">
          <label slot="label">Display link icon</label>
          <el-switch
            slot="labelRight0"
            :value="getProp('showIcon')"
            @change="setProp('showIcon',$event)"/>
        </sidebar-layout-control>

        <sidebar-layout-control
          v-if="getProp('showIcon')"
          :control-spacing="controlSpacingIcon" >
          <label slot="label">Icon</label>
          <icon-picker
            slot="control"
            :value="getLocalProp(`iconName`)"
            @change="setLocalProp(`iconName`, $event)"/>
        </sidebar-layout-control>

        <horizontal-text-align
          v-if="!showLinkGroup"
          :value="getStyle('textAlign', '', groupOptions)"
          :layout-config="{last:{controlSpacing:'large'} ,useSeparator:true}"
          label="Horizontal align"
          @change="setStyleFromChild('textAlign', $event, groupOptions)"/>

        <sidebar-layout-control
          v-if="!showLinkGroup"
          label-spacing="none">
          <label slot="label"/>
          <sidebar-add-button
            slot="labelRight"
            @click="handleAddItem">
            Add link
          </sidebar-add-button>
        </sidebar-layout-control>

      </el-collapse-item>
    </el-collapse>

    <el-collapse
      v-if="showLinkGroup"
      :accordion="true"
      v-model="activeNameGroup">
      <el-collapse-item
        title="Link Group"
        name="linkGroup">
        <group-section
          :node-model="model"
          :group-model="parentModel"
          type="link"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import linkConfig from '@/page-components/link/index';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import LinkControl from '@/components/sidebar/panels/content/LinkControl';
import InputWithDelay from '@/components/controls/InputWithDelay';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import IconPicker from '@/components/controls/IconPicker';
import GroupSection from '@/page-components/link/ui/GroupSection';
import SidebarAddButton from '@/components/controls/SidebarAddButton';
import _ from '@/common/utils/lodash';
import InputWithPreserveWhiteSpace from '@/components/controls/InputWithPreserveWhiteSpace';
import { escapeHtmlContent } from '@/common/utils/dom';

export default {
  name: 'LinkContent',
  components: {
    InputWithPreserveWhiteSpace,
    GroupSection,
    LinkControl,
    InputWithDelay,
    SidebarLayoutControl,
    IconPicker,
    SidebarAddButton,
  },
  extends: ContentBasePanel,
  data() {
    return {
      defaultValue: linkConfig.defaultValue,
      activeName_: 'linkProperties',
      activeNameGroup: 'linkGroup',
    };
  },
  computed: {
    labelSpacingDisplayIcon() {
      if (this.showLinkGroup) {
        if (this.getProp('showIcon')) {
          return 'large';
        }
        return 'none';
      }
      return 'large';
    },
    controlSpacingIcon() {
      if (this.showLinkGroup) {
        return 'none';
      }
      return 'large';
    },
    showLinkGroup() {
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
        name: 'hop-link',
        parentId: this.parentModel.id,
      });
    },
  },
};
</script>
