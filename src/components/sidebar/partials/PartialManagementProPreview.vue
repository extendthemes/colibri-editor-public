<template>
  <div class="partial-management-pro-preview">
    <div
      class="partial-management-pro-preview__buttons"
      aria-hidden="true"
      inert>
      <sidebar-layout-control>
        <label slot="control"/>
        <span
          slot="controlRight"
          class="el-button el-button--primary el-button--small is-disabled sidebar-button colibri-button colibri-button-color--primary sidebar-button--small">
          <span>Create new {{ type }}<advanced-pro-badge/></span>
        </span>
      </sidebar-layout-control>
      <sidebar-layout-control
        v-if="showSetDefault"
        control-spacing="none">
        <label slot="control"/>
        <span
          slot="controlRight"
          class="el-button el-button--primary el-button--small is-disabled sidebar-button colibri-button colibri-button-color--primary sidebar-button--small">
          <span>Set as default for {{ pageTypeLabel }}<advanced-pro-badge/></span>
        </span>
      </sidebar-layout-control>
    </div>
    <sidebar-layout-control control-spacing="none">
      <label slot="control"/>
      <span
        slot="controlRight"
        class="partial-management-pro-preview__more"
        role="button"
        tabindex="0"
        @click="openUpgrade"
        @keydown.enter="openUpgrade">{{ $t('pro.more.segment') }}</span>
    </sidebar-layout-control>
  </div>
</template>

<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import AdvancedProBadge from '@/components/sidebar/panels/AdvancedProBadge';
import ProMixin from '@/common/mixins/pro-mixin';

export default {
  name: 'PartialManagementProPreview',
  components: {
    SidebarLayoutControl,
    AdvancedProBadge,
  },
  mixins: [ProMixin],
  props: {
    type: {
      type: String,
      default: 'header',
    },
    pageTypeLabel: {
      type: String,
      default: '',
    },
    showSetDefault: {
      type: Boolean,
      default: false,
    },
    usource: {
      type: String,
      default: '',
    },
  },
  methods: {
    openUpgrade($event) {
      $event.preventDefault();
      $event.stopPropagation();
      this.proItemOpenPopup($event.currentTarget, false, {
        message: this.$t('pro.partials.msg'),
        usource: this.usource,
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.partial-management-pro-preview__buttons {
  pointer-events: none;
  user-select: none;
}

.partial-management-pro-preview__buttons .el-button {
  cursor: default;
}

.partial-management-pro-preview__more {
  display: inline-block;
  padding: 4px 0;
  font-family: $sidebar-font-family;
  font-size: 12px;
  font-weight: 500;
  color: #1989fa;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}
</style>
