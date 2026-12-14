<template>
  <el-select
    ref="selectControl"
    :size="size"
    :value="value"
    :disabled="disabled"
    v-bind="selectAttributes"
    :popper-class="popperClass"
    placeholder="Select"
    @visible-change="$emit('visible-change', $event)"
    @change="change">
    <el-option
      v-for="item in items"
      v-if="! hasDefaultSlot"
      :class="proItemOnFreeClass(item)"
      :ref="item.value"
      :key="item.value"
      :label="item.label"
      :value="item.value">
      <pro-more-options
        v-if="isProMoreOptionsItem(item)"
        :passive="true"
        :short="true"/>
      <template v-else>
      <span>{{ item.label }}</span>
      <colibri-pro-badge v-if="proItemOnFree(item)" />
      </template>
    </el-option>
    <slot/>
  </el-select>
</template>

<script>
import _ from '@/common/utils/lodash';
import ProMixin from '@/common/mixins/pro-mixin';
import ColibriProBadge from '@/components/controls/ColibriProBadge';
import ProMoreOptions from '@/components/controls/free/ProMoreOptions';
import { isProMoreOptionsItem } from '@/common/utils';

export default {
  name: 'SelectControlOld',
  components: {
    ColibriProBadge,
    ProMoreOptions,
  },
  mixins: [ProMixin],
  model: {
    event: 'change',
  },
  props: {
    items: Array,
    value: [String, Number],
    size: String,
    disabled: Boolean,
    popperClass: String,
    filterable: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    selectAttributes() {
      let attributes = {};
      if (this.filterable) {
        attributes.filterable = true;
      }
      return attributes;
    },
    hasDefaultSlot() {
      return !!this.$slots.default;
    },
    itemsByValue() {
      return _.keyBy(this.items, item => {
        return item.value;
      });
    },
    selectedNodeModelName() {
      return _.get(this.$store.getters['page/selectedNodeModel'], 'name', '').replace(/hop-/, '');
    }
  },
  methods: {
    change($event) {
      const item = this.getItemByValue($event);
      let usource = "";
      try {
        let selectedPanel = _.kebabCase(jQuery(".toolbar-title-text").text());
        let controlLabel = _.kebabCase(jQuery(this.$el).parents(".sidebar-layout-control").eq(0).find("label").text());
        usource = this.selectedNodeModelName + '/' + controlLabel + `/option/${item.value}`
      } catch (e) {
      }
      if (this.proItemOnFree(item)) {
        const node = _.get(this.$refs, `selectControl.$el`);
        let popupOptions = {
          usource : usource
        };
        if (isProMoreOptionsItem(item)) {
          popupOptions.message = this.$t('pro.more.msg');
        }
        this.proItemOpenPopup(node, false, popupOptions);
        return;
      }
      this.$emit('change', $event);
    },
    isProMoreOptionsItem(item) {
      return isProMoreOptionsItem(item);
    },
    getItemByValue(value) {
      return _.get(this.itemsByValue, value, {});
    },
  },
};
</script>

<style>
.el-select .el-input__inner {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
