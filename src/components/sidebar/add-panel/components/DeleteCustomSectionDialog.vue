<template>
  <el-dialog
    ref="dialog"
    :before-close="handleDialogClose"
    :visible.sync="visible"
    title="Confirm action"
    class="wordpress-pages-dialog">
    <div>
      This will permanently delete the reusable section.
    </div>
    <div
      slot="footer"
      class="dialog-footer">
      <link-button @click="handleDialogCancel">Cancel</link-button>
      <sidebar-button
        :round="false"
        :loading="loading"
        color="red"
        @click="handleDialogConfirm">Delete</sidebar-button>
    </div>
  </el-dialog>
</template>
<script>
import LinkButton from '@/components/controls/LinkButton';
import SidebarButton from '@/components/controls/SidebarButton';
import _ from '@/common/utils/lodash';

const defaultValue = {
  postId: null,
};
export default {
  name: 'DeleteCustomSectionDialog',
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
  },
  data() {
    return {
      visible: false,
      loading: false,
    };
  },
  watch: {
    value(newValue, oldValue) {
      if (_.isEqual(newValue, oldValue)) {
        this.visible = true;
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
    show() {
      this.visible = true;
    },
    moveElementInDom() {
      document.body.appendChild(this.$el);
    },
    resetState() {
      this.visible = false;
      this.loading = false;
    },
    handleDialogCancel() {
      this.resetState();
    },

    handleDialogConfirm() {
      this.loading = true;
      let postId = this.value.postId;
      let data = {
        postId,
      };
      this.$service.rest
        .post('/colibri/v1/presets/delete', data)
        .done(data => {
          this.loading = false;
          this.$emit('deleted', postId);
          this.$notify({
            title: 'Success',
            message: 'Reusable section deleted',
            type: 'success',
          });
          this.resetState();
        })
        .fail(e => {
          console.error(e);
          this.loading = false;
          this.$notify({
            title: 'Error',
            message: 'Failed to delete reusable section',
            type: 'error',
          });
          this.resetState();
        });
    },
    handleDialogClose() {
      this.resetState();
    },
  },
};
</script>
