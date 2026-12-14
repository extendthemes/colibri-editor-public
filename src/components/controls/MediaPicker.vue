<template>
  <div :class="[pickerDefaultClass, {'has-image': mediaExists}]">
    <el-popover
      ref="image-picker"
      :title="title"
      v-model="showPicker"
      placement="right-start"
      popper-class="sidebar-popover-container"
      width="200">
      <el-input
        :value="value"
        @change="onInputChange($event)"/>
    </el-popover>

    <div
      v-if="!imageValue && !mediaExists"
      class="media-picker-placeholder-hitzone"
      @click="chooseMedia"/>

    <div
      class="image-picker-inner d-flex align-content-center"
      @click="chooseMedia">
      <div class="media-container">

        <img
          v-if="imageValue"
          ref="image"
          :src="imageValue"
          class="image-preview">

        <video
          v-if="mediaExists && type == 'video'"
          ref="video"
          :key="value"
          muted="muted"
          class="video-preview">
          <source
            :src="value"
            type="video/mp4">
        </video>

        <div
          class="media-picker-select-area"/>
        <div
          v-if="showPositionPointer"
          ref="positionPointer"
          :style="{'top':pointerPosition.y + '%','left':pointerPosition.x + '%'}"
          class="position-pointer"
          @click="pointerClickHandler"
        >
          <div class="el-slider__button-wrapper">
            <div class="el-slider__button el-tooltip"/>
          </div>
        </div>

      </div>

      <svgicon
        v-if="!mediaExists"
        name="font-awesome/pencil"
        width="24"
        height="24"
        class="media-picker-icon"/>
      <i v-if="!mediaExists"/>
    </div>

  </div>
</template>

<script>

import VideoBackground from '@/assets/libraries/vue-videobg-custom/VideoBackground';
import HButton from '@/components/controls/Button';
import VueDraggableResizable from 'vue-draggable-resizable';

export default {
  name: 'ImagePicker',
  components: {
    VideoBackground,
    HButton,
    VueDraggableResizable,
  },
  props: {
    value: {
      type: String,
      default: '',
    },
    title: {
      type: String,
      default: 'Image picker title',
    },
    type: {
      type: String,
      default: 'image',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    disabledDot: {
      type: Boolean,
      default: false,
    },
    position: {
      type: Object,
      default() {
        return {
          x: false,
          y: false,
        };
      },
    },
  },
  data() {
    return {
      showPicker: false,
      pointerPosition: {
        x: 0,
        y: 0,
      },
    };
  },

  computed: {
    mediaExists() {
      if (this.value) {
        return true;
      }
      return false;
    },
    pickerDefaultClass() {
      return 'image-picker-container';
    },
    imageValue() {
      if (this.type === 'image') {
        return this.value;
      }
      return false;
    },
    showPositionPointer() {
      if (
        (this.position.x !== false || this.position.y !== false) &&
        !this.disabledDot
      ) {
        if (this.value) {
          this.updatePointerPosition();
          return true;
        }
      }

      return false;
    },
  },
  watch: {
    showPositionPointer: {
      immediate: true,
      handler(value) {
        if (value) {
          this.initBullet();
        }
      },
    },
    value(value, oldValue) {
      if (value && !oldValue) {
        this.initBullet();
      }
    },
  },
  methods: {

    pointerClickHandler($event) {
      $event.stopPropagation();
    },
    initBullet() {
      this.updatePointerPosition();
      this.$nextTick(() => {
        let node = this.$refs.positionPointer;

        if (!node) {
          return;
        }

        node.removeEventListener('mousedown', this.pointerDownListener);
        node.addEventListener('mousedown', this.pointerDownListener);
      });
    },
    updatePointerPosition() {
      this.$set(this, 'pointerPosition', this.pointerPercentagePositions());
    },

    pointerDownListener() {
      document.addEventListener('mouseup', this.pointerUpListener);
      document.addEventListener('mousemove', this.pointerMoveListener);
    },

    pointerUpListener() {
      document.removeEventListener('mouseup', this.pointerUpListener);
      document.removeEventListener('mousemove', this.pointerMoveListener);
      this.$emit('changePosition', {
        x: this.pointerPosition.x,
        y: this.pointerPosition.y,
      });
    },

    pointerMoveListener(event) {
      let clientX = Math.max(0, event.clientX);
      let clientY = Math.max(0, event.clientY);
      let containerRect = this.$refs[this.type].getBoundingClientRect();

      let pointerX = Math.min(
        Math.max(0, clientX - containerRect.x),
        containerRect.width,
      );

      let pointerY = Math.min(
        Math.max(0, clientY - containerRect.y),
        containerRect.height,
      );

      let x = (pointerX / containerRect.width) * 100;
      let y = (pointerY / containerRect.height) * 100;

      this.pointerPosition = { x, y };
    },

    pointerPercentagePositions() {
      let x = 50,
        y = 50;

      x =
        this.position.x !== undefined && this.position.x !== false
          ? this.position.x
          : 50;
      y =
        this.position.x !== undefined && this.position.y !== false
          ? this.position.y
          : 50;

      return { x, y };
    },

    onInputChange(event) {
      this.$emit('change', event);
    },

    chooseMedia() {
      if (this.disabled) {
        return;
      }

      let self = this;
      this.$service.openMediaBrowser({
        callback(src) {
          let sources = [].concat(src);
          if (sources.length) {
            self.$emit('change', sources[0]);
          }
        },
        type: this.type,
      });
    },
  },
};
</script>

<style scoped>
.video-preview {
  width: 100%;
  max-height: 200px;
}

.image-preview {
  max-height: 200px;
}

.image-picker-inner {
  cursor: pointer;
}

.media-picker-select-area {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  z-index: 1;
}
.media-container {
  display: inline-block;
  position: relative;
  line-height: 0;
  max-height: 100%;
}

.position-pointer {
  position: absolute;
  z-index: 2;
}

.position-pointer .el-slider__button-wrapper {
  transform: translateX(-50%) translateY(-50%);
  position: static;
  display: block;
}

.media-picker-placeholder-hitzone {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 10;
}
</style>
