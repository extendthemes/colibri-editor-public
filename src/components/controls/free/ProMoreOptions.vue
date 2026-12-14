<template>
  <span
    :class="['colibri-pro-more-options', { 'colibri-pro-more-options--block': block }]"
    :title="short ? $t('pro.more.title') : null"
    :aria-label="short ? $t('pro.more.title') : null"
    @click="onClick">{{ label || (short ? $t('pro.more.short') : $t('pro.more.label')) }}</span>
</template>

<script>
import ProMixin from '@/common/mixins/pro-mixin';

export default {
  name: 'ProMoreOptions',
  mixins: [ProMixin],
  props: {
    usource: {
      type: String,
      default: '',
    },
    passive: {
      type: Boolean,
      default: false,
    },
    block: {
      type: Boolean,
      default: false,
    },
    short: {
      type: Boolean,
      default: false,
    },
    label: {
      type: String,
      default: '',
    },
  },
  methods: {
    onClick($event) {
      if (this.passive) {
        return;
      }
      $event.preventDefault();
      $event.stopPropagation();
      this.proItemOpenPopup(this.$el, false, {
        message: this.$t('pro.more.msg'),
        usource: this.usource,
      });
    },
  },
};
</script>

<style lang="scss">
.colibri-pro-more-options {
  font-family: $sidebar-font-family;
  font-size: 12px;
  font-weight: 500;
  color: #1989fa;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}

.colibri-pro-more-options--block {
  display: block;
  padding: 6px 0;
}
</style>
