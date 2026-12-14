<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Search Properties"
        name="searchProperties">
        <sidebar-layout-control>
          <label slot="label">Layout</label>
          <select-control-old
            slot="control"
            :value="getProp('layout')"
            :items="searchConfig.layoutOptions"
            @change="setProp('layout', $event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control>
          <label slot="label">Placeholder text</label>
          <input-with-delay
            slot="control"
            :value="getLocalProp('placeholderText')"
            type="input"
            @input="setLocalProp('placeholderText',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control v-if="getProp('layout')!=='inputOnly'">
          <label slot="label">Button type</label>
          <select-control-old
            slot="control"
            :value="getProp('buttonType')"
            :items="searchConfig.buttonTypeOptions"
            @change="setProp('buttonType', $event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control 
          v-if="getProp('buttonType')==='text'&&getProp('layout')!=='inputOnly'" 
          control-spacing="none">
          <label slot="label">Button text</label>
          <input-with-delay
            slot="control"
            :value="getLocalProp('buttonText')"
            type="input"
            @input="setLocalProp('buttonText',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control 
          v-if="getProp('buttonType')==='icon'&&getProp('layout')!=='inputOnly'" 
          control-spacing="none">
          <label slot="label">Icon</label>
          <icon-picker
            slot="control"
            :value="getLocalProp('iconName')"
            @change="setLocalProp('iconName', $event)"/>
        </sidebar-layout-control>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import searchConfig from '../index';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SelectControlOld from '@/components/controls/SelectOld';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import InputWithDelay from '@/components/controls/InputWithDelay';
import IconPicker from '@/components/controls/IconPicker';

export default {
  name: 'SearchUi',
  components: {
    SelectControlOld,
    SidebarLayoutControl,
    InputWithDelay,
    IconPicker,
  },
  extends: ContentBasePanel,
  data() {
    return {
      searchConfig,
      activeName_: 'searchProperties',
    };
  },
};
</script>

<style scoped>
</style>
