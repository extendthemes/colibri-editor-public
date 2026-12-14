<template>
  <div
    class="disabled-overlay-wrapper overlay-position d-flex align-items-center justify-content-center"
    @click.native="handleClick">
    <span
      v-if="availableOnlyInProMsg"
      ref="text"
      :class="{'pro-btn':isButton}"
      class="pro-msg"
      @click="showAvailableInProPopover()">{{ availableOnlyInProMsg }}</span>
    <div
      class="overlay-position overlay"
      @click.native="handleClick"/>
  </div>
</template>

<script>
import ProMixin from '@/common/mixins/pro-mixin';
import { ProLinkMixin } from '@/common/mixins/pro-link';
export default {
  name: 'DisabledOverlay',
  mixins: [ProMixin, ProLinkMixin],
  props: {
    showMessage: {
      type: Boolean,
      default: true,
    },
    message: {
      type: String,
      default: null,
    },

    isButton: {
      type: Boolean,
      default: false,
    },
    usource : {
      type:String,
      default:""
    },
    ucontent : {
      type:String,
      default:""
    }
  },
  computed: {
    availableOnlyInProMsg() {
      if (this.showMessage) {
        return this.message || this.$t('pro.typography');
      }
      return '';
    },
  },
  methods: {
    handleClick($event) {
      $event.stopImmediatePropagation();
      $event.preventDefault();
    },

    showAvailableInProPopover() {
      if (this.isButton) {
        this.proItemOpenPopup(this.$refs.text, false, {
          usource : this.usource,
          ucontent : this.ucontent
        });
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.pro-msg {
  z-index: 2;
  padding-top: 5px;
  padding-bottom: 5px;
  padding-left: 10px;
  padding-right: 10px;
  background-color: #ff9326;
  border-radius: 20px;
  color: white;
}
.overlay-position {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
}
.overlay {
  background-color: white;
  opacity: 0.8;
  z-index: 1;
}

.pro-msg.pro-btn {
  cursor: pointer;
}

.pro-msg.pro-btn:hover {
  box-shadow: 0 0 1px 1px rgba(0, 0, 0, 0.22);
  cursor: pointer;
}
</style>
