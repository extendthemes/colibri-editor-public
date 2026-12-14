<template>
  <el-dialog
    ref="dialog"
    :before-close="handleDialogClose"
    :visible.sync="visible"
    title="Save reusable section"
    class="wordpress-pages-dialog sidebar-popover-container">
    <div>
      <form @submit.prevent="handleDialogConfirm">
        <sidebar-layout-control>
          <label slot="label">Name</label>
          <el-input
            ref="sectionPresetNameInput"
            slot="control"
            v-model="sectionPresetForm.name"
            size="small"/>
        </sidebar-layout-control>
      </form>
    </div>
    <div
      slot="footer"
      class="dialog-footer">
      <link-button @click="handleDialogCancel">Cancel</link-button>
      <sidebar-button
        :round="false"
        :disabled="sectionPresetForm.name === ''"
        :loading="loading"
        @click="handleDialogConfirm">Save</sidebar-button>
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
  name: 'UserSectionSaveDialog',
  components: {
    SidebarLayoutControl,
    SidebarButton,
    LinkButton,
  },
  data() {
    return {
      visible: false,
      loading: false,
      sectionPresetForm: {
        name: '',
      },
    };
  },
  computed: {
    storeData() {
      return this.$store.getters['ui/userSectionsDialogData'];
    },
    model() {
      return _.get(this.storeData, 'model');
    },
  },
  watch: {
    storeData(newValue, oldValue) {
      if (!_.isEqual(newValue, oldValue)) {
        this.visible = newValue.show;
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
      let value = structure.exportNode(this.model);
      let valueJson = JSON.stringify(cleanNode(value));
      let data = {
        value: JSON.stringify({
          category: 'Reusable Sections',
          name: this.sectionPresetForm.name,
          component: 'hop-section',
          value: valueJson,
        }),
      };
      this.$service.rest
        .post('/colibri/v1/presets', data)
        .done(data => {
          this.$notify({
            title: 'Success',
            message: 'Reusable section saved',
            type: 'success',
          });

          data = JSON.parse(data);
          this.$store.dispatch('content/ADD_USER_TEMPLATE', data);
          this.resetState();
          this.sectionPresetForm.name = '';
        })
        .fail(e => {
          console.error(e);
          this.$notify({
            title: 'Error',
            message: 'Could not save reusable section',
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
