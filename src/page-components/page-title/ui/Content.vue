<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Page Title Properties"
        name="pageTitleProperties">
        <sidebar-layout-control>
          <label slot="label">Heading type</label>
          <select-control
            slot="control"
            :value="getLocalProp('tag','')"
            :items="configPageTitle.headingOptions"
            @change="setLocalProp('tag', $event)"/>
        </sidebar-layout-control>
        <text-align-ui-wrapper :layout-config="{last:{controlSpacing:'none'}}"/>
      </el-collapse-item>
      <el-collapse-item
        title="Formatting for Pages"
        name="formattingForPages">
        <sidebar-layout-control>
          <label slot="label">Normal Page Format</label>
          <el-input
            slot="control"
            :value="getSiteGlobal('titles.normalPageFormat')"
            type="textarea"
            @input="setSiteGlobal('titles.normalPageFormat',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control>
          <label slot="label">Normal Results Page</label>
          <el-input
            slot="control"
            :value="getSiteGlobal('titles.normalResultsPage')"
            type="textarea"
            @input="setSiteGlobal('titles.normalResultsPage',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control control-spacing="none">
          <label slot="label">404 Error Page</label>
          <el-input
            slot="control"
            :value="getSiteGlobal('titles.errorPage')"
            type="textarea"
            @input="setSiteGlobal('titles.errorPage',$event)"/>
        </sidebar-layout-control>
      </el-collapse-item>
      <el-collapse-item
        title="Formatting for Blog"
        name="formattingForBlog">
        <sidebar-layout-control>
          <label slot="label">Single Post</label>
          <el-input
            slot="control"
            :value="getSiteGlobal('titles.singlePost')"
            type="textarea"
            @input="setSiteGlobal('titles.singlePost',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control>
          <label slot="label">Category archive</label>
          <el-input
            slot="control"
            :value="getSiteGlobal('titles.categoryArchive')"
            type="textarea"
            @input="setSiteGlobal('titles.categoryArchive',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control>
          <label slot="label">Author archive</label>
          <el-input
            slot="control"
            :value="getSiteGlobal('titles.authorArchive')"
            type="textarea"
            @input="setSiteGlobal('titles.authorArchive',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control>
          <label slot="label">Tag archive</label>
          <el-input
            slot="control"
            :value="getSiteGlobal('titles.tagArchive')"
            type="textarea"
            @input="setSiteGlobal('titles.tagArchive',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control>
          <label slot="label">Year archive</label>
          <el-input
            slot="control"
            :value="getSiteGlobal('titles.yearArchive')"
            type="textarea"
            @input="setSiteGlobal('titles.yearArchive',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control>
          <label slot="label">Month archive</label>
          <el-input
            slot="control"
            :value="getSiteGlobal('titles.monthArchive')"
            type="textarea"
            @input="setSiteGlobal('titles.monthArchive',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control control-spacing="none">
          <label slot="label">Day archive</label>
          <el-input
            slot="control"
            :value="getSiteGlobal('titles.dayArchive')"
            type="textarea"
            @input="setSiteGlobal('titles.dayArchive',$event)"/>
        </sidebar-layout-control>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControl from '@/components/controls/Select';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import configPageTitle from '../index';
export default {
  name: 'PageTitleContent',
  components: {
    SidebarLayoutControl,
    SelectControl,
    TextAlignUiWrapper,
  },
  extends: ContentBasePanel,
  data() {
    return {
      configPageTitle,
      activeName_: 'pageTitleProperties',
    };
  },
};
</script>
