<template>
  <el-button
    :style="styleButton"
    :disabled="disabled"
    :class="classes"
    type="primary"
    size="small"
    @click="onClick">
    <span v-visible="!loading">
      <svgicon
        v-if="showIcon"
        :name="iconName"
        class="sidebar-button__icon"
        width="16"
        height="16"/>
      <slot >Click me</slot>
    </span>
    <span
      v-if="loading"
      class="sidebar-button__spinner-container">
      <svgicon
        class="sidebar-button__spinner"
        name="font-awesome/spinner-solid"
        width="14"
        height="14"/>
    </span>
  </el-button>
</template>

<script>
import _ from '@/common/utils/lodash';
import ProMixin from '@/common/mixins/pro-mixin';
import ColibriProBadge from '@/components/controls/ColibriProBadge';
import { ProLinkMixin } from '@/common/mixins/pro-link';
export default {
  name: 'SidebarButton',
  components: { ColibriProBadge },
  mixins: [ProMixin, ProLinkMixin],
  props: {
    type: {
      type: String,
      default: 'small',
    },
    iconName: {
      type: String,
      default: 'font-awesome/plus-circle',
    },
    customWidth: {
      type: Boolean,
      default: false,
    },
    width: {
      type: String,
      default: '100%',
    },
    showIcon: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    color: {
      type: String,
      default: 'primary',
    },
    loading: {
      type: Boolean,
      default: false,
    },
    round: {
      type: Boolean,
      default: true,
    },
    horizontalPadding: {
      type: [String, Number, Boolean],
      default: false,
    },
    proOnly: {
      type: Boolean,
      default: false,
    },

  },
  computed: {
    showProRestrictions() {
      return this.proOnly;
    },
    classes() {
      const typeClass = `sidebar-button--${this.type}`;
      let classes = [
        'sidebar-button',
        'colibri-button',
        `colibri-button-color--${this.color}`,
        typeClass,
      ];
      if (this.showIcon) {
        classes.push('sidebar-button--with-icon');
      }
      if (this.round) {
        classes.push('sidebar-button--round');
      }
      return classes;
    },
    styleButton() {
      let padding = {};
      if (this.horizontalPadding !== false) {
        let pad = this.horizontalPadding;
        if (!isNaN(this.horizontalPadding)) {
          pad += 'px';
        }
        padding = {
          paddingLeft: pad,
          paddingRight: pad,
        };
      }

      if (this.customWidth) {
        return {
          ...padding,
          width: this.width,
        };
      } else {
        return {
          ...padding,
        };
      }
    },
  },
  methods: {
    
    onClick($event) {
      if (this.loading) {
        return;
      }
      if (this.showProRestrictions) {
        const node = this.$el;
        this.proItemOpenPopup(node, false, {
          usource : this.usource
        });
        return;
      }
      this.$emit('click', $event);
    },
  },
};
</script>
