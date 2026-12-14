<template>
  <el-tooltip content="Preview changes">
    <a
      id="colibri-preview"
      type="submit"
      name="colibri-preview"
      class="dashicons dashicons-visibility"
      value=""
      @click="handleClick"/>
  </el-tooltip>
</template>

<script>
import { getPreviewURL } from '@/common/wordpress/customizer';

export default {
  name: 'WordpressPreviewButton',
  mounted() {
    top.jQuery('#customize-header-actions').append(this.$el);
  },
  methods: {
    handleClick(event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      let url = this.getPreviewURL();
      let win = window.open('', '_blank');
      win.document.write(
        '<div style="height:100%;width:100%;display: flex;align-items: center;justify-content: center;"><p style="text-align:center;font-size: 28px;color: #1989fa;text-transform: uppercase;">Generating preview. Please wait...<p></div>',
      );
      top.CP_Customizer._setContent(function() {
        win.location = url;
      }, true);
    },
    getPreviewURL() {
      return getPreviewURL();
    },
  },
};
</script>
<style>
#colibri-preview {
  cursor: pointer;
  float: right;
  margin-right: 15px;
  position: relative;
  width: 20px;
  height: 20px;
  box-shadow: none;
  top: calc(50% - 10px);
}
</style>
