<template>
  <div
    v-click-outside="handleClosePopper"
    v-show="showPopper"
    :style="style"
    class="upgrade-to-pro-popup  sidebar-popover-container el-popover el-popper el-popover--blue-arrow "
    @click="onClick">
    <div
      x-arrow=""
      class="popper__arrow"/>
    <span
      class="upgrade-to-pro-popup__close"
      @click="handleClosePopper">&times</span>
    <span class="upgrade-to-pro-popup__text">{{ message }}</span>
    <div>
      <sidebar-button
        :round="false"
        :horizontal-padding="10"
        color="orange"
        @click="upgradeToPro">{{ $t('pro.upgrade.label') }}</sidebar-button>
      <sidebar-button
        :round="false"
        :horizontal-padding="10"
        color="blue"
        @click="tryOnline">{{ $t('pro.try.label') }}</sidebar-button>
    </div>
  </div>
</template>
<script>
import _ from '@/common/utils/lodash';
import SidebarButton from '@/components/controls/SidebarButton';
import Popper from 'popper.js';
import ClickOutside from '@/common/libraries/click-outside';
import { staticStore } from '@/store';
import { ZIndexGroups } from '@/common/utils/zindex';

import { ProLinkMixin } from '@/common/mixins/pro-link';

const popperOptions = {
  enableScrolling: true,
  modifiers: {
    arrow: {
      element: '.popper__arrow',
  },
    hide: {
      enabled: false,
    },
    flip: {
      enabled: false,
    },
    preventOverflow: {
      enabled: true,
      boundariesElement: 'window',
    },
  },
  placement: 'bottom',
};

export default {
  name: 'UpgradeToProPopup',
  directives: { ClickOutside },
  components: { SidebarButton },
  mixins: [ProLinkMixin],
  data() {
    return {
      popper: null,
      showPopper: false,
      message: this.$t('pro.popup.option')
    };
  },
  computed: {
    style() {
      return { zIndex: ZIndexGroups.POPOVERS_LEVEL_2 };
    },
    proItemClicked() {
      return this.$store.getters['ui/proItemClicked'];
    },
  },
  watch: {
    proItemClicked(clicked, oldValue) {
      if (
        clicked.value &&
        (!oldValue || clicked.modified !== oldValue.modified)
      ) {
        this.message = _.get(
          clicked,
          'value.message',
          this.$t('pro.popup.option'),
        );
       
        this.usource = _.get(
          clicked,
          'value.usource'
        );

        this.ucontent = _.get(
          clicked,
          'value.ucontent'
        );
        this.displayPopper();
      }
    },
  },
  mounted() {
    document.querySelector('body').appendChild(this.$el);
    this.initPopper();
  },
  methods: {
    onClick($event) {
      $event.preventDefault();
      $event.stopImmediatePropagation();
      this.handleClosePopper($event);
    },
    upgradeToPro($event) {
      this.handleClosePopper($event);
      if ($event) {
        window.open(this.decorateProLink(this.$t('pro.link')), '_blank');
      }
    },
    tryOnline($event) {
      this.handleClosePopper($event);
      if ($event) {
        window.open(this.decorateProLink(this.$t('pro.try.link')), '_blank');
      }
    },
    handleClosePopper($event) {
      if (!this.showPopper) {
        return;
      }
      this.showPopper = false;
      $event.preventDefault();
    },
    displayPopper() {
      this.showPopper = true;
      this.updatePopperReference(staticStore.proBadgeSelectedElement);
    },
    initPopper() {
      const initialReference = document.body;
      this.popper = new Popper(initialReference, this.$el, popperOptions);
    },
    updatePopperReference(referenceElement) {
      if (!referenceElement) {
        this.handleClosePopper();
        return;
      }
      this.popper.reference = referenceElement;
      this.popper.update();
    },
  },
};
</script>
<style lang="scss">
.upgrade-to-pro-popup.sidebar-popover-container {
  $popup-background-color: #2a3644;
  overflow: visible;
  border: none;
  color: white;
  background-color: $popup-background-color;
  padding: 30px;
  width: 310px;
  display: flex;
  justify-content: center;
  flex-direction: column;
  text-align: center;
  .upgrade-to-pro-popup__text {
    display: inline-block;
    margin-bottom: 15px;
  }
  .upgrade-to-pro-popup__close {
    line-height: 5px;
    color: white;
    position: absolute;
    top: 10px;
    right: 10px;
    font-size: 20px;
    cursor: pointer;
  }
  .sidebar-button {
    flex-grow: 0;
    flex-basis: auto;
    border-radius: 4px;
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
