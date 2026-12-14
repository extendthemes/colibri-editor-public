<template>
  <sidebar-layout-container
    v-loading="request.loading"
    :use-horizontal-padding="false">

    <sidebar-layout-control v-if="request.success">
      <el-alert
        slot="control"
        :closable="false"
        class="alert-colibri-pages-panel"
        type="success"
        title="The page was successfully created.">
        <div class="add-page-alert__controls">
          <link-button
            class="pages-panel-notice-button"
            @click="handleClose">Close</link-button>
          <sidebar-button
            type="tiny"
            class="pages-panel-notice-button"
            @click="handleSuccessEdit">Edit page</sidebar-button>
        </div>
      </el-alert>
    </sidebar-layout-control>
    <sidebar-layout-control v-if="request.failure">
      <el-alert
        slot="control"
        :closable="false"
        :title="errorText"
        class="colibri-pages-alert alert-colibri-pages-panel"
        type="error">
        <div class="add-page-alert__controls">
          <link-button
            class="pages-panel-notice-button"
            @click="handleClose">Close</link-button>
        </div>
      </el-alert>
    </sidebar-layout-control>

    <div
      v-if="!showForm"
      class="d-flex justify-content-end">
      <sidebar-add-button @click="showForm = true">Add page</sidebar-add-button>
    </div>
    <div v-if="showForm">
      <sidebar-layout-control>
        <label slot="label">Page name</label>
        <el-input
          slot="control"
          v-model="pageName"
          @keyup.native.enter="handleCreatePage"/>
      </sidebar-layout-control>

      <sidebar-layout-control>
        <label slot="label"/>
        <link-button
          slot="labelRight0"
          @click="handleClose">Cancel</link-button>
        <sidebar-button
          slot="labelRight1"
          :disabled="pageTitleIsEmpty"
          :show-icon="false"
          @click="handleCreatePage">Create page</sidebar-button>
      </sidebar-layout-control>
    </div>
  </sidebar-layout-container>
</template>

<script>
import SidebarAddButton from '@/components/controls/SidebarAddButton';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import SidebarButton from '@/components/controls/SidebarButton';
import _ from '@/common/utils/lodash';
import LinkControl from '@/components/sidebar/panels/content/LinkControl';
import LinkButton from '@/components/controls/LinkButton';

const requestDefault = {
  loading: false,
  success: false,
  failure: false,
  successData: {},
};

export default {
  name: 'AddPage',
  components: {
    LinkButton,
    LinkControl,
    SidebarButton,
    SidebarLayoutContainer,
    SidebarLayoutControl,
    SidebarAddButton,
  },
  data() {
    return {
      errorText:
        'An error occurred while trying to create the new page. Please try creating the new page from the Pages section of the WP admin.',
      pageName: '',
      showForm: false,
      request: _.cloneDeep(requestDefault),
    };
  },
  computed: {
    pageTitleIsEmpty() {
      return this.pageName === '';
    },
  },
  methods: {
    handleClose() {
      this.handleRequestReset();
      this.showForm = false;
    },
    handleSuccessEdit() {
      const link = _.get(this.request.successData, 'link');
      const label = _.get(this.request.successData, 'label');
      this.$emit('edit', {
        url: link,
        label,
      });
      this.handleClose();
    },
    handleRequestSuccess(data = {}) {
      this.showForm = false;
      this.request = {
        loading: false,
        success: true,
        successData: data,
        failure: false,
        failureData: {},
      };
    },
    handleRequestFailure(data = {}) {
      this.showForm = false;
      this.request = {
        loading: false,
        success: false,
        successData: {},
        failure: true,
        failureData: data,
      };
    },
    handleRequestReset() {
      this.showForm = false;
      this.request = _.cloneDeep(requestDefault);
    },
    handleCreatePage() {
      if (this.request.loading) {
        return;
      }
      this.request.loading = true;

      const userId = this.$wp.data('current_user_id');
      const pageName = this.pageName;
      const postData = {
        title: pageName,
        author: userId,
        status: 'publish',
      };
      this.$service.rest
        .post('wp/v2/pages', postData)
        .done(data => {
          const newLink = _.get(data, 'link');
          if (!newLink) {
            return;
          }

          const homePageUrl = this.$wp.data('home_page_url');
          const encodedLink = encodeURIComponent(newLink);
          const customizerLink = `${homePageUrl}/wp-admin/customize.php?url=${encodedLink}`;
          data = {
            label: pageName,
            link: customizerLink,
          };
          this.handleRequestSuccess(data);
        })
        .fail(e => {
          this.handleRequestFailure();
        });
    },
  },
};
</script>
<style lang="scss">
.add-page-alert {
  text-align: justify;
  &__controls {
    display: flex;
    margin-top: 8px;
    justify-content: center;
    align-items: center;
    & > *:not(:last-child) {
      margin-right: 10px;
    }
  }
}
.alert-colibri-pages-panel {
  .el-alert__title {
    color: black;
    font-weight: normal;
  }
  .pages-panel-notice-button {
    font-weight: 500 !important;
    font-size: 10px !important;
    text-transform: uppercase !important;
  }
}
</style>
