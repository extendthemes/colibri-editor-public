<template>
  <div>
    <sidebar-layout-control>
      <label slot="label">Video type:</label>
      <select-control
        slot="control"
        :disabled="disabled"
        :value="getValue('videoType')"
        :items="videoProperties.videoTypeOptions"
        @change="setValue('videoType', $event)"/>
    </sidebar-layout-control>
    <sidebar-layout-control v-show="useInternalVideo">
      <label slot="label">Self hosted video</label>
      <media-picker
        slot="control"
        :disabled="disabled"
        :value="getValue('internalUrl')"
        :position="getValue('position')"
        type="video"
        title="Video"
        @change="setValue('internalUrl', $event.url); setValue('internalVideoMime', $event.mime)"
        @changePosition="setValue('position',$event)"/>
    </sidebar-layout-control>

    <sidebar-layout-control
      v-show="useExternalVideo"
      :use-separator="true">
      <label slot="label">External video</label>
      <el-input
        slot="control"
        :disabled="disabled"
        :value="getValue('externalUrl')"
        title="Video"
        @input="setValue('externalUrl', $event)"/>
    </sidebar-layout-control>
    <sidebar-layout-control>
      <note
        slot="control"
        :title="null"
        class="background-video-note"
        message="Mobile browsers usually disable video backgrounds to save bandwidth. Please set a cover image to be displayed in this case."/>
    </sidebar-layout-control>
    <sidebar-layout-control
      :control-spacing="none">
      <label slot="label">Video poster</label>
      <media-picker
        slot="control"
        :disabled="disabled"
        :value="getValue('poster.url')"
        title="Video poster path"
        @change="setValue('poster.url', $event.url)"/>
    </sidebar-layout-control>

  </div>
</template>

<script>
import ChildCommunication from '../../../../../common/mixins/communications/child-communication';
import MediaPicker from '../../../../controls/MediaPicker';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import _ from '@/common/utils/lodash';
import { properties as videoProperties } from '@/common/node-structure/styles/background/video';
import SelectControl from '@/components/controls/Select';
import Note from '@/page-components/spacer/control/Note';
import { YoutubeDefaultVideo } from '@/common/utils/colibri-static-asset-url';

export default {
  name: 'BackgroundVideoControl',
  components: {
    MediaPicker,
    SidebarLayoutControl,
    SelectControl,
    Note,
  },
  mixins: [ChildCommunication],
  props: {
    value: {
      type: Object,
      required: true,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      videoProperties,
    };
  },
  computed: {
    youtubeVideoUrl() {
      return this.getValue('externalUrl');
    },
    useExternalVideo() {
      return this.getValue('videoType') === 'external';
    },
    useInternalVideo() {
      return this.getValue('videoType') === 'internal';
    },
  },
  mounted() {
    let url = this.youtubeVideoUrl || '';
    if (url.includes('coYirc_qoSA')) {
      this.setValue('externalUrl', YoutubeDefaultVideo());
    }
  },
  methods: {
    chooseVideo() {},
  },
};
</script>
<style>
.background-video-note {
  padding-top: 0 !important;
  padding-bottom: 0 !important;
}
</style>
