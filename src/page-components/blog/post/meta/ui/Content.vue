<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Metadata properties"
      name="metadataProperties">

      <text-align-ui-wrapper
        :layout-config="{last:{controlSpacing:'large'}}"
        :options="{styledComponent:''}"/>

      <sortable-collapse
        :elements="getLocalProp('metadata')"
        :show-checkbox-button="true"
        :show-custom-title="true"
        :show-icon-title="true"
        :show-icon="true"
        @reorder="setLocalProp('metadata',$event)">

        <div slot-scope="prop">
          <sidebar-layout-control 
            v-if="prop.item.value==='date'">
            <label slot="label">Date format</label>
            <select-control-old
              slot="control"
              :value="getLocalProp('dateFormat')"
              :items="metedataConfig.dateFormatOptions"
              @change="setLocalProp('dateFormat',$event)"/>
          </sidebar-layout-control>

          <sidebar-layout-control
            label-spacing="large">
            <label slot="label">Prefix</label>
            <el-input
              slot="labelRight"
              :value="prop.item.prefix"
              type="input"
              @input="setLocalProp(`metadata[${prop.index}].prefix`,$event)"/>
          </sidebar-layout-control>


          <sidebar-layout-control
            label-spacing="large">
            <label slot="label">Suffix</label>
            <el-input
              slot="labelRight"
              :value="prop.item.suffix"
              type="input"
              @input="setLocalProp(`metadata[${prop.index}].suffix`,$event)"/>
          </sidebar-layout-control>


          <sidebar-layout-control
            label-spacing="none">
            <label slot="label">Icon</label>
            <icon-picker
              slot="control"
              :value="prop.item.icon"
              default-package-name="icons8-line-awesome"
              @change="setLocalProp(`metadata[${prop.index}].icon`, $event)"/>
          </sidebar-layout-control>
        </div>

      </sortable-collapse>

      <sidebar-layout-control>
        <label slot="label">Separator</label>
        <el-input
          slot="labelRight"
          :value="getLocalProp('separator')"
          type="input"
          @input="setLocalProp('separator',$event)"/>
      </sidebar-layout-control>

      <sidebar-layout-control label-spacing="none">
        <label slot="label">Show icons</label>
        <el-switch
          slot="labelRight"
          :value="getLocalProp('showIcons')"
          @change="setLocalProp('showIcons', $event),showIcons($event)"/>
      </sidebar-layout-control>


    </el-collapse-item>
  </el-collapse>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SortableCollapse from '@/page-components/pricing-table/control/SortableCollapse';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import SelectControlOld from '@/components/controls/SelectOld';
import metedataConfig from '../index';
import IconContainer from '@/page-components/common/icon/IconContainer';
import IconPicker from '@/components/controls/IconPicker';

export default {
  name: 'ProductExcerptContent',
  components: {
    IconPicker,
    IconContainer,
    SortableCollapse,
    SidebarLayoutControl,
    TextAlignUiWrapper,
    SelectControlOld,
  },
  extends: ContentBasePanel,
  data() {
    return {
      activeName_: 'metadataProperties',
      metedataConfig,
    };
  },
  methods: {
    showIcons($event) {
      if ($event) {
        this.setStyle('display', 'inline-block', { styledComponent: 'icons' });
      } else {
        this.setStyle('display', 'none', { styledComponent: 'icons' });
      }
    },
  },
};
</script>
