<template>
  <div class="wp-colibri-panel-container">
    <sidebar-layout-container top-spacing="none">
      <el-collapse
        :accordion="true"
        v-model="activeName">
        <el-collapse-item
          v-for="(template) in templates"
          v-if="showTemplate(template)"
          :key="template.value"
          :title="template.label"
          :name="template.value">
          <template-panel :template="template"/>
        </el-collapse-item>
        <el-collapse-item
          title="Header"
          name="header">
          <partial-panel type="header"/>
        </el-collapse-item>

        <el-collapse-item
          title="Footer"
          name="footer">
          <partial-panel type="footer"/>
        </el-collapse-item>
      </el-collapse>
    </sidebar-layout-container>
  </div>
</template>
<script>
import TemplatePanel from '@/components/sidebar/panels/templates/TemplatePanel';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import PartialPanel from '@/components/sidebar/panels/templates/PartialPanel';
import Vue from 'vue';
import { blogSidebarFallback } from '@/components/sidebar/panels/templates/utils';

const templates = [
  {
    value: 'blog',
    label: 'Blog',
    sidebars: ['right'],
    fallback: {
      sidebars: blogSidebarFallback,
    },
  },
  {
    value: 'woocommerce',
    label: 'Woocommerce',
    showTemplate() {
      let { woocommerce } = Vue.$wp.previewData('activePlugins', {});
      return woocommerce;
    },
    sidebars: ['left'],
    fallback: {
      sidebars(sidebarSide, fallback) {
        return fallback;
      },
    },
  },
];

export default {
  name: 'TemplatesPanel',
  components: {
    PartialPanel,
    SidebarLayoutContainer,
    TemplatePanel,
  },

  data() {
    return {
      activeName: 'blog',
      templates,
    };
  },

  computed: {},

  methods: {
    showTemplate(template) {

      let showTemplate = _.get(template, 'showTemplate');
      if (showTemplate) {
        if (typeof showTemplate === 'function') {
          return showTemplate();
        }
        if (typeof showTemplate === 'boolean') {
          return showTemplate;
        }
      }
      return true;
    },
  },
};
</script>
