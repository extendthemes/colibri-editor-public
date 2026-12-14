<template>
  <div class="colibri-wordpress-title-section">
    <div class="accordion-section-title">
      <span class="preview-notice">You are customizing</span>
      <strong class="panel-title site-title">
        {{ currentPageTitle }}
      </strong>
    </div>
    <el-tooltip content="Add content">
      <el-button
        class="wp-colibri-add-elements toolbar-title-add colibri-button-color--primary "
        @click="showAddPanel">
        <svgicon name="font-awesome/plus"/>
      </el-button>
    </el-tooltip>
  </div>
</template>

<script>
import LinkControl from '@/components/sidebar/panels/content/LinkControl';
import _ from '@/common/utils/lodash';
import { AddPanelMixin } from '@/components/sidebar/add-panel/config';

export default {
  name: 'WordpressTitleSection',
  components: { LinkControl },
  mixins: [AddPanelMixin],
  data() {
    return {
      currentPageTitle: null,
    };
  },
  mounted() {
    this.getPageTitle();
    this.moveElementInDom();
  },
  methods: {
    getPageTitle() {
      this.currentPageTitle = this.$wp.previewData('currentPageTitle');
    },
    moveElementInDom() {
      document.querySelector('#customize-info').appendChild(this.$el);
    },
    showAddPanel(event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      this.toggleAddPanel();
    },
  },
};
</script>
<style lang="scss">
.colibri-wordpress-title-section {
  position: relative;
  z-index: 0;
}
#customize-info > *:not(.colibri-wordpress-title-section) {
  display: none;
}
</style>
