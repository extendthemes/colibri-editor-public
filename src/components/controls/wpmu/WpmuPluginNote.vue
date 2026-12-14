<template>
  <note
    v-loading="isPluginProcessing(slug)"
    v-if="canDisplayNote()"
    slot="control"
    :show-only-slot="true"
    class="wpmu-plugin-note"
    type="warning">
    <div class="slot-container">
      <template v-if="!isPluginActive(slug)">
        <slot/>
      </template>

      <template v-if="isPluginActive(slug) && showConfigureButton">
        <slot name="active"/>
        <a
          :href="getPluginPageURL(slug)"
          :class="['colibri-button-color--blue el-button plugin-button el-button--primary']"
          class="plugin-button colibri-button-color--blue"
          target="_blank">
          Open {{ name }} Settings Page
        </a>
      </template>
    </div>
    <div v-if="!isPluginActive(slug)">
      <sidebar-button
        :round="false"
        class="plugin-button colibri-button-color--blue"
        @click="installAndActivate(slug)">
        {{ getPluginButtonText(slug,name) }}
      </sidebar-button>
    </div>
  </note>
</template>

<script>
import WPMUPanelsMixins from './wpmu-panels-mixins';
import Note from '@/page-components/spacer/control/Note';
import SidebarButton from '@/components/controls/SidebarButton';

export default {
  name: 'WpmuPluginNote',
  components: { SidebarButton, Note },
  mixins: [WPMUPanelsMixins],
  props: {
    slug: {
      type: String,
      default: '',
    },

    name: {
      type: String,
      default: '',
    },

    showConfigureButton: {
      type: Boolean,
      default: false,
    },
  },

  methods: {
    canDisplayNote() {
      const canDisplay =
        !this.isPluginActive(this.slug) || this.showConfigureButton;
      return canDisplay && !this.isSuppressed(this.slug);
    },
  },
};
</script>

<style scoped>
.wpmu-plugin-note {
  padding-top: 0;
}

.plugin-button {
  color: #ffffff;
  width: 100%;
  text-decoration: none;
  margin-top: 16px;
  margin-bottom: 0;
}

.plugin-button.button-disabled {
  pointer-events: none;
}

.slot-container {
  text-align: center;
}
</style>
