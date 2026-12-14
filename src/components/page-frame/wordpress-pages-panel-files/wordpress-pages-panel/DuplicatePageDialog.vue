<template>
  <el-dialog
    ref="dialog"
    :before-close="handleDialogClose"
    :visible.sync="visible"
    :title="dialogTitle"
    class="wordpress-pages-dialog sidebar-popover-container">
    <div>
      <form @submit.prevent="handleDialogConfirm">
        <sidebar-layout-control>
          <label slot="label">Page title</label>
          <el-input
            ref="sectionPresetNameInput"
            slot="control"
            v-model="form.title"
            size="small"/>
        </sidebar-layout-control>
      </form>
    </div>
    <div
      slot="footer"
      class="dialog-footer">
      <link-button @click="handleDialogCancel">Cancel</link-button>
      <sidebar-button
        :disabled="form.title === ''"
        :round="false"
        :loading="loading"
        @click="handleDialogConfirm">Duplicate</sidebar-button>
    </div>
  </el-dialog>
</template>
<script>
import LinkButton from '@/components/controls/LinkButton';
import SidebarButton from '@/components/controls/SidebarButton';
import _ from '@/common/utils/lodash';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import { structure } from '@/common/node-structure/structure';
import { cleanNode } from '@/common/node-structure/structure';

export default {
  name: 'DuplicatePageDialog',
  components: {
    SidebarLayoutControl,
    SidebarButton,
    LinkButton,
  },
  data() {
    return {
      visible: false,
      loading: false,
      page: null,
      form: {
        title: '',
      },
    };
  },
  computed: {
    dialogTitle() {
      return `Duplicate page "${_.get(this.page, 'label')}"`;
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
    initDuplicatePageName() {
      this.form.title = `${this.page.label}--copy`;
    },
    duplicatePage(page) {
      this.page = page;
      this.visible = true;
      this.initDuplicatePageName();
    },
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
      let page = this.page;
      let data = {
        postId: page.id,
        ...this.form,
      };
      this.duplicatingPageId = page.id;
      this.$service.rest
        .post('/colibri/v1/pages/duplicate', data)
        .done(data => {
          let newPage = JSON.parse(data);
          let savedData = {
            oldPage: page,
            newPage,
          };
          this.$emit('saved', savedData);
          this.resetState();
          this.$notify({
            title: 'Success',
            message: 'Page duplicated',
            type: 'success',
          });
        })
        .fail(e => {
          console.error(e);
          this.$notify({
            title: 'Error',
            message: 'Could not duplicate',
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
