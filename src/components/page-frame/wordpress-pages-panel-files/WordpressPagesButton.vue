<template>
  <a
    :class="buttonClasess">
    <el-tooltip content="Add or edit other pages">
      <svgicon
        name="font-awesome/file-solid"
        width="16"
        height="14"
        @click="toggleShowWordpressPages"/>
    </el-tooltip>
  </a>
</template>
<script>
export default {
  name: 'WordpressPagesButton',
  computed: {
    showWordpressPagesPanel() {
      return this.$store.getters['ui/showWordpressPagesPanel'];
    },
    buttonClasess() {
      let classes = ['sidebar-wordpress-header-button'];
      if (this.showWordpressPagesPanel) {
        classes.push('sidebar-wordpress-header-button-active');
      }

      return classes;
    },
  },
  mounted() {
    top.jQuery('#customize-header-actions').append(this.$el);
  },
  methods: {
    toggleShowWordpressPages(event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      this.$store.dispatch(
        'ui/showWordpressPagesPanel',
        !this.$store.getters['ui/showWordpressPagesPanel'],
      );
    },
  },
};
</script>
<style lang="scss">
.sidebar-wordpress-header-button {
  $icon-color: var(--wp-admin-theme-color);
  $icon-color-hover: rgb(24, 58, 214);
  $button-border-color: var(--wp-admin-theme-color-darker-10);
  display: flex;
  align-items: center;
  justify-content: center;
  float: right;
  height: 100%;
  margin: 0;
  margin-right: 15px;
  border-top: 2px solid transparent;
  box-shadow: none !important;

  svg {
    outline: none;
    cursor: pointer;
    fill: $icon-color;
    &:hover {
      fill: $icon-color-hover;
    }
  }
}
</style>
