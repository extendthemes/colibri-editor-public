<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Options"
      name="options">
      <down-arrow-options :panels-data="getCustomModelPanelsData(scrollToContainerModelId)"/>
    </el-collapse-item>
    <el-collapse-item
      title="Button Properties"
      name="buttonProperties">
      <pro-more-options
        :block="true"
        usource="button/icon"/>
      <sidebar-layout-control>
        <label slot="label">Text</label>
        <input-with-delay
          slot="control"
          :value="getLocalProp('text')"
          @input="setLocalProp('text', $event)"/>
      </sidebar-layout-control>
      <button-size :panels-data="panelsData"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import ButtonSize from '@/page-components/button/ui/components/ButtonSize';
import DownArrowOptions from '@/page-components/scroll-to/sub-components/down-arrow/ui/content/DownArrowOptions';
import CustomModelPanelsData from '@/page-components/common/mixins/custom-model-panels-data';
import _ from '@/common/utils/lodash';
import InputWithDelay from '@/components/controls/InputWithDelay';
import IconPicker from '@/components/controls/IconPicker';
import ProMoreOptions from '@/components/controls/free/ProMoreOptions';
export default {
  name: 'ScrollButton',
  components: {
    ProMoreOptions,
    IconPicker,
    InputWithDelay,
    DownArrowOptions,
    SidebarLayoutControl,
    ButtonSize,
  },
  extends: ContentBasePanel,
  mixins: [CustomModelPanelsData],
  data() {
    return {
      activeName_: 'options',
    };
  },
  computed: {
    scrollToContainerModelId() {
      let buttonGroupId = _.get(this.model, 'parentId');
      let buttonGroupModel = this.getNodeById(buttonGroupId);
      let scrollToModelId = _.get(buttonGroupModel, 'parentId');
      return scrollToModelId;
    },
  },
  methods: {
  },
};
</script>

<style scoped>
</style>
