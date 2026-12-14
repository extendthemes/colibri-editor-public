<template>
  <el-dialog
    v-loading="loading"
    ref="dialog"
    :before-close="handleDialogClose"
    :visible.sync="visible"
    title="You have unsaved changes"
    class="wordpress-pages-dialog">
    <div>
      You are being redirected to the <span class="wordpress-pages-dialog__page-label">{{ pageLabel }}</span> page.</br>
      Would you like to save these changes or revert them?
    </div>
    <div
      slot="footer"
      class="dialog-footer">
      <link-button @click="handleDialogCancel">Revert changes</link-button>
      <sidebar-button @click="handleDialogConfirm">Publish changes</sidebar-button>
    </div>
  </el-dialog>
</template>
<script>
import LinkButton from '@/components/controls/LinkButton';
import SidebarButton from '@/components/controls/SidebarButton';
import _ from '@/common/utils/lodash';
import Vue from 'vue';

const defaultValue = {
  page: {
    url: '',
    label: '',
  },
};
export default {
  name: 'PagesDialog',
  components: {
    SidebarButton,
    LinkButton,
  },
  props: {
    value: {
      type: Object,
      default() {
        return defaultValue;
      },
    },
    showDialog: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      visible: false,
      loading: false,
    };
  },
  computed: {
    pageLabel() {
      return _.get(this.value, 'page.label');
    },
  },
  watch: {
    showDialog(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.visible = newValue;
      }
    },
  },
  beforeDestroy() {
    const dialogDom = this.$el;
    dialogDom.parentNode.removeChild(dialogDom);
  },
  mounted() {
    this.moveElementInDom();
  },
  methods: {
    moveElementInDom() {
      document.body.appendChild(this.$el);
    },
    handleDialogRedirect() {
      const link = _.get(this.value, 'page.url');
      if (link) {
        setTimeout(() => {
          window.location.href = link;
        }, 0);
      }
      this.visible = false;
    },
    handleDialogCancel() {

      this.visible = true;
      this.loading = true;
      let api = window.wp.customize;
      const uuid = api.settings.changeset.uuid;
      const data = {
        uuid,
      };
      Vue.$service.api.call(
        'post/autoDraftDelete',
        data,
        () => {

        },
        err => {
        },
        () => {
          this.$wp.setStatusPublished();
          this.handleDialogRedirect();
          this.loading = false;
          this.visible = false;
        },
      );

    },
    customizerSaveErrorFunction() {
      const wp = window.wp.customize;
      this.visible = false;
      this.loading = false;
      wp.unbind('error', this.customizerSaveErrorFunction);
    },
    customizerSaveFunction(saved) {
      if (!saved) {
        return;
      }
      const wp = window.wp.customize;
      wp.state('saved').unbind(this.customizerSaveFunction);
      this.visible = false;
      this.loading = false;
      this.handleDialogRedirect();
    },
    handleCustomizerSave() {
      this.loading = true;
      const wp = window.wp.customize;
      wp.state('saved').bind(this.customizerSaveFunction);
      wp.bind('error', this.customizerSaveErrorFunction);
      top.CP_Customizer.save();
    },
    handleDialogConfirm() {
      this.handleCustomizerSave();
    },
    handleDialogClose() {
      this.visible = false;
      this.loading = false;
    },
  },
};
</script>
<style lang="scss">
.wordpress-pages-dialog {
  font-family: $sidebar-font-family;
  .el-dialog {
    width: 400px;
  }
  .wordpress-pages-dialog__page-label {
    font-weight: bold;
  }
  .dialog-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    > *:not(:last-child) {
      margin-right: 10px;
    }
  }
}
</style>
