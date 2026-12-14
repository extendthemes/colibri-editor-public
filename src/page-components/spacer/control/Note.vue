<template>
  <div
    :class="['block-note-outside', {['block-note-outside--no-spacing']: noSpacing}]">
    <div :class="messageClasses">
      <label
        v-if="!showOnlySlot && title"
        class="label-title">{{ title }}</label>
      <label
        v-if="!showOnlySlot && message"
        class="label-message">{{ message }}</label>
      <div
        v-if="showOnlySlot"
        class="only-slot">
        <slot/>
      </div>
      <span
        v-if="showCloseButton"
        class="block-message__close"
        @click="$emit('close')">&times</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Note',
  props: {
    type: {
      type: String,
      default: 'default',
    },
    title: {
      type: String,
      default: 'NOTE:',
    },
    noSpacing: {
      type: Boolean,
      default: false,
    },
    message: {
      type: String,
      default: 'There are no styling properties available for this element.',
    },
    showOnlySlot: {
      type: Boolean,
      default: false,
    },
    showCloseButton: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    messageClasses() {
      let classes = ['block-message', `block-message--${this.type}`];
      return classes;
    },
  },
};
</script>
<style lang="scss" scoped>
.block-note-outside {
  background-color: white;
  padding: 20px 0;
  margin: 0 -20px;
}
.block-note-outside.block-note-outside--no-spacing {
  padding: 0;
}
.block-message {
  position: relative;
  border-radius: 3px;
  margin: 0 20px;
  padding: 15px 10px;
  border: solid 1px transparent;
  &--default {
    background-color: rgba(3, 169, 244, 0.05);
    border-color: rgba(3, 169, 244, 0.1);
  }
  &--danger {
    color: #721c24;
    background-color: #f8d7da;
    border-color: #f5c6cb;
  }
  &--warning {
    color: #000;
    background-color: #fff5dc;
    border-color: #ffe194;
  }
  &--success {
    color: #155724;
    background-color: #d4edda;
    border-color: #c3e6cb;
  }
  &__close {
    position: absolute;
    right: 0;
    top: 0;
    font-size: 16px;
    line-height: 16px;
    margin-right: 5px;
    cursor: pointer;
  }
}

.block-message .label-title {
  font-size: 14px;
  font-weight: 500;
  color: #4a4a4a;
  padding-bottom: 10px;
  display: block;
}
.block-message .label-message {
  font-size: 12px;
  color: #4a4a4a;
  display: block;
}
.only-slot {
  font-size: 12px;
  color: #4a4a4a;
}
</style>
