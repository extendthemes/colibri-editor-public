<template>
  <div>
    <sidebar-layout-control>
      <label slot="label">Image</label>
      <media-picker
        slot="control"
        :disabled="disabled"
        :value="getValue('url')"
        @change="setValue('url', $event.url)"/>
    </sidebar-layout-control>
    <sidebar-layout-control control-spacing="none">
      <h-button
        slot="control"
        :disabled="disabled"
        class="full-width-button"
        @click="handleReset('')">
        Remove slide
      </h-button>
    </sidebar-layout-control>
  </div>
</template>

<script>
import ChildCommunication from '@/common/mixins/communications/child-communication';
import { getSlideDefault } from '@/common/node-structure/styles/background/slideshow';
import MediaPicker from '@/components/controls/MediaPicker';
import HButton from '@/components/controls/Button';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import _ from '@/common/utils/lodash';

export default {
  name: 'BackgroundSlide',
  components: {
    SidebarLayoutControl,
    MediaPicker,
    HButton,
  },
  mixins: [ChildCommunication],
  props: {
    slideValue: {},
    index: {},
    disabled: {
      type: Boolean,
      default: false,
    },
  },

  computed: {
    value() {
      let slideDefault = getSlideDefault();
      return _.merge({}, slideDefault, this.slideValue);
    },
  },
};
</script>
