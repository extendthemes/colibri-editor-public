<template>
  <el-collapse
    v-model="activeName"
    :accordion="true">
    <el-collapse-item
      title="Layout structure"
      name="layoutStrucutre">
      <sidebar-layout-control>
        <label slot="label">Enable {{ label(sidebar.id) }} Sidebar</label>
        <el-switch
          slot="labelRight"
          :value="isSidebarVisible"
          @change="setShowSidebar"/>
      </sidebar-layout-control>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import Note from '@/page-components/spacer/control/Note';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import _ from '@/common/utils/lodash';
import { findWidgetArea } from '@/page-components/copyright/utils';
import { blogSidebarFallback } from '@/components/sidebar/panels/templates/utils';

const Labels = {
  'sidebar-1': 'Blog Pages',
  'ecommerce-left': 'WooCommerce Left',
};

export default {
  name: 'ContentMain',
  components: { SidebarLayoutControl, Note },
  extends: ContentBasePanel,
  data() {
    return {
      activeName_: 'layoutStrucutre',
    };
  },
  computed: {
    sidebar() {
      let widgetArea = findWidgetArea(this.model);
      let id = _.get(widgetArea, 'props.widgetAreaId', '');
      return {
        id,
        path: id.match('ecommerce') ? 'woocommerce' : 'blog',
        side: id.match('left') ? 'left' : 'right',
      };
    },
    sidebarPath() {
      return `templates.${
        this.sidebar.path
      }.props.descendants.section.sidebars.${this.sidebar.side}`;
    },
    isSidebarVisible() {
      return this.getSiteGlobal(
        this.sidebarPath,
        blogSidebarFallback(this.sidebar.side, false),
      );
    },
  },
  methods: {
    label(id) {
      return _.get(Labels, id, '');
    },
    setShowSidebar(value) {
      this.setSiteGlobal(this.sidebarPath, value);
    },
  },
};
</script>

<style scoped>
</style>
