<template>
  <el-dialog
    v-loading="requestIsLoading"
    v-if="visible"
    ref="dialog"
    :append-to-body="true"
    :visible.sync="visible"
    :close-on-click-modal="false"
    width="30%"
    title="Warning">
    <div>
      There are posts, pages, categories or tags without language.
    </div>
    <div
      slot="footer"
      class="dialog-footer">
      <link-button
        :href="translateLink"
        @click="handleTranslatePages">You can set them all to the default language</link-button>
    </div>
  </el-dialog>
</template>

<script>
import axios from 'axios';
import LinkButton from '@/components/controls/LinkButton';

export default {
  name: 'PolylangPopup',
  components: { LinkButton },
  data() {
    return {
      visible: false,
      translateLink: 'www.google.com',
      request: {
        state: '',
      },
    };
  },
  computed: {
    requestIsLoading() {
      return this.request.state === 'pending';
    },
  },
  mounted() {
    let data = this.$wp.previewData('polylang', {});
    this.visible = !_.get(data, 'current_page_has_default_language', true);
    this.translateLink = _.get(
      data,
      'set_content_to_default_language_link',
      '',
    );
  },
  methods: {
    async handleTranslatePages() {
      this.request.state = 'pending';
      location.assign(this.translateLink);
      return;
      try {
        await this.translateRequest();
      } catch (e) {
        this.request.state = 'error';
      }
    },
    async translateRequest() {
      return axios.get(this.translateLink).then(() => {
        this.request.state = 'success';
        this.visible = false;
        location.reload();
      });
    },
  },
};
</script>
