<template>
  <el-button-group class="colibri-select-buttons-container">
    <div class="h-row no-gutters">
      <sidebar-select-button
        v-for="item in buttonItems"
        :key="item.value"
        :ref="item.value"
        :class="proItemOnFreeClass(item)"
        :is-selected="buttonIsSelected(item.value)"
        :title="item.label"
        class="h-col"
        @click="handleButtonClicked(item)">
        <span v-if="optionsType === 'string'">
          {{ item.label }}
        </span>
        <svgicon
          v-if="optionsType === 'svg'"
          :name="item.iconPath"
          :width="iconSize"
          :height="iconSize"/>
        <colibri-pro-badge v-if="proItemOnFree(item)" />
      </sidebar-select-button>
      <sidebar-select-button
        v-if="proMoreOptionsItem"
        ref="proMoreOptions"
        :title="$t('pro.more.title')"
        :aria-label="$t('pro.more.title')"
        class="h-col colibri-pro-more-segment"
        @click="handleProMoreOptionsClicked">
        <span>{{ proMoreOptionsSegmentLabel }}</span>
      </sidebar-select-button>
    </div>
  </el-button-group>
</template>

<script>
import '@/assets/sidebar-vue-svg-icons/font-awesome';
import SidebarSelectButton from '@/components/controls/SidebarSelectButton';
import ProMixin from '@/common/mixins/pro-mixin';
import ColibriProBadge from '@/components/controls/ColibriProBadge';
import _ from '@/common/utils/lodash';
import { isProMoreOptionsItem, withoutProMoreOptions } from '@/common/utils';

export default {
  name: 'SelectControl',
  components: {
    ColibriProBadge,
    SidebarSelectButton,
  },
  mixins: [ProMixin],
  model: {
    event: 'change',
  },
  props: {
    items: {
      type: Array,
      default: () => {
        return [];
      },
    },
    value: { type: [String, Number], default: '' },
    size: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
    optionsType: {
      type: String,
      default: 'string',
    },
    iconSize: {
      type: [String, Number],
      default: '14',
    },
  },
  computed: {
    buttonItems() {
      let items = this.items;
      items = withoutProMoreOptions(items);
      return items;
    },
    proMoreOptionsItem() {
      return _.find(this.items, isProMoreOptionsItem) || null;
    },
    proMoreOptionsSegmentLabel() {
      if (this.buttonItems.length <= 2) {
        return this.$t('pro.more.segment');
      }
      return this.$t('pro.more.segmentShort');
    },
    hasDefaultSlot() {
      return !!this.$slots.default;
    },
    selectedNodeModelName() {
      return _.get(this.$store.getters['page/selectedNodeModel'], 'name', '').replace(/hop-/, '');
    }
  },
  methods: {
    itemIsDisabled(item) {
      return this.disabled || this.proItemOnFree(item);
    },

    buttonIsSelected(buttonValue) {
      return this.value === buttonValue;
    },
    getButtonClasses(buttonValue) {
      let classes = ['h-col', 'sidebar-select-button'];

      return classes;
    },
    handleProMoreOptionsClicked() {
      const usource =
        _.get(this.proMoreOptionsItem, 'usource') ||
        this.selectedNodeModelName + '/more-options';
      this.proItemOpenPopup(_.get(this.$refs, 'proMoreOptions.$el'), false, {
        message: this.$t('pro.more.msg'),
        usource,
      });
    },
    handleButtonClicked(item) {
      let usource = "";
      try {
        let controlLabel = _.kebabCase(jQuery(this.$el).parents(".sidebar-layout-control").eq(0).find("label").text());
        usource = this.selectedNodeModelName + '/' + controlLabel + `/option/${item.value}`
      } catch (e) {
      }
      const newValue = item.value;
      if (this.proItemOnFree(item)) {
        const node = _.get(this.$refs, `[${item.value}][0].$el`);
        this.proItemOpenPopup(node, true, {
          usource
        });
        return;
      }

      if (this.disabled || newValue === this.value) {
        return;
      }

      this.$emit('change', newValue);
    },
  },
};
</script>

<style lang="scss">
.colibri-select-buttons-container {
  width: 100%;
}
.colibri-select-buttons-container .colibri-pro-more-segment {
  padding-left: 4px;
  padding-right: 4px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: #1989fa;
  font-weight: 500;
}
</style>
