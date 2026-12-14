<template>
  <div :class="rowClasses">
    <div
      v-for="(item, index) in itemsWithDummies"
      :key="item.value"
      :ref="item.value"
      :class="getOuterClasses(item)">
      <div
        v-if="isProMoreOptionsItem(item)"
        :title="$t('pro.more.title')"
        :aria-label="$t('pro.more.title')"
        class="select-with-icon-inner d-flex align-items-center justify-content-center flex-column"
        @click="onProMoreOptionsClick(item)">
        <span class="select-with-icon-pro-more-label">{{ $t('pro.more.short') }}</span>
      </div>
      <template v-else>
      <colibri-pro-badge v-if="proItemOnFree(item)" />
      <el-tooltip
        :content="item.label"
        :enterable="false"
        :hide-after="1000"
        effect="dark"
        placement="top">
        <div
          v-if="!item.dummy"
          :class="innerClasses(item)"
          @click="onClick(item)">

          <div
            v-if="item.icon"
            class="sel-with-ic-icon-container d-flex justify-content-center"
            v-html="item.icon"/>

        </div>
      </el-tooltip>
      </template>
    </div>
  </div>
</template>

<script>
import ProMixin from '@/common/mixins/pro-mixin';
import ColibriProBadge from '@/components/controls/ColibriProBadge';
import _ from '@/common/utils/lodash';
import { isProMoreOptionsItem, withoutProMoreOptions } from '@/common/utils';

const dummyItem = {
  dummy: true,
  value: 'dummy',
};

export default {
  name: 'SelectWithIcon',
  components: {
    ColibriProBadge,
  },
  mixins: [ProMixin],
  props: {
    value: {
      type: String,
      default: null,
    },
    items: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  data() {
    return {
      itemsPerRow: 3,
      svgSize: {
        width: '102',
        height: '42',
      },
    };
  },
  computed: {
    rowClasses() {
      let classes = ['select-with-icon-row', 'h-row', 'no-gutters'];
      return classes;
    },

    itemsWithDummies() {
      let items = this.items;
      const proMoreOptions = _.find(items, isProMoreOptionsItem);
      items = withoutProMoreOptions(items);
      if (proMoreOptions) {
        items = items.concat([proMoreOptions]);
      }
      let itemsOnLastRow = items.length % this.itemsPerRow;
      let missingItems = 0;
      if (itemsOnLastRow) {
        missingItems = this.itemsPerRow - itemsOnLastRow;
      }
      if (missingItems) {
        items = items.concat(this.getDummyItems(missingItems));
      }

      return items;
    },
    selectedNodeModelName() {
      return _.get(this.$store.getters['page/selectedNodeModel'], 'name', '').replace(/hop-/, '');
    }
  },
  methods: {
    innerClasses(item) {
      let classes = [
        'select-with-icon-inner',
        'd-flex',
        'align-items-center',
        'justify-content-center',
        'flex-column',
      ];

      return classes;
    },
    getDummyItems(numberOfItems = 0) {
      const dummyItems = [];
      for (let i = 0; i < numberOfItems; i++) {
        dummyItems.push(dummyItem);
      }

      return dummyItems;
    },
    itemIsDisabled(item) {
      return false;
    },
    isProMoreOptionsItem(item) {
      return isProMoreOptionsItem(item);
    },
    onProMoreOptionsClick(item) {
      const usource =
        _.get(item, 'usource') || this.selectedNodeModelName + '/more-options';
      this.proItemOpenPopup(_.get(this.$refs, `[${item.value}][0]`), false, {
        message: this.$t('pro.more.msg'),
        usource,
      });
    },
    onClick(item) {
      if (this.proItemOnFree(item)) {
        let usource = "";
        try {
          let selectedPanel = _.kebabCase(jQuery(".toolbar-title-text").text());
          let controlLabel = _.kebabCase(jQuery(this.$el).parents(".sidebar-layout-control").eq(0).find("label").text());
          usource = this.selectedNodeModelName + '/' + controlLabel + `/option/${item.value}`
        } catch (e) {
        }
        const node = _.get(this.$refs, `[${item.value}][0]`);
        this.proItemOpenPopup(node, true, {
          usource : usource
        });
        return;
      }
      if (this.itemIsDisabled(item)) {
        return;
      }

      const newValue = item.value;
      if (newValue !== this.value) {
        this.$emit('change', newValue);
      }
    },
    getOuterClasses(item) {
      let classes = ['select-with-icon-grid-item', 'h-col-4'];
      if (item.value === this.value) {
        classes.push('select-with-icon-is-selected');
      }
      if (item.dummy) {
        classes.push('select-with-icon-dummy');
      }
      if (this.itemIsDisabled(item)) {
        classes.push('select-with-icon-grid-item--disabled');
      }

      if (isProMoreOptionsItem(item)) {
        classes.push('select-with-icon-pro-more');
        return classes;
      }
      classes = classes.concat(this.proItemOnFreeClass(item));

      return classes;
    },
  },
};
</script>
<style lang="scss">
@import '../../page-components/variables';

.select-with-icon-row {
  .select-with-icon-grid-item {
    $elements-per-row: 3;

    $background-color: white;
    $background-color-hover: $theme-controls-primary-color;
    $background-color-selected: $theme-controls-primary-color-background;

    $border-color: $theme-controls-border-color;
    $border-color-hover: $theme-controls-primary-color;
    $border-color-selected: $theme-controls-primary-color;

    $text-color-hover: $theme-controls-text-color-with-primary-color-bg;
    $text-color-selected: $theme-controls-primary-color;

    $border-radius: 4px;

    background-color: $background-color;
    border: 1px solid $border-color;
    position: relative;
    width: 100%;
    fill: #606266;
    margin-left: -1px;

    &:nth-child(n + #{$elements-per-row + 1}) {
      margin-top: -1px;
    }

    &:nth-child(#{$elements-per-row}n + 1) {
      margin-left: 0;
    }

    &:first-child {
      border-top-left-radius: $border-radius;
    }

    &:nth-child(#{$elements-per-row}) {
      border-top-right-radius: $border-radius;
    }
    &:last-child {
      border-bottom-right-radius: $border-radius;
    }
    &:nth-last-child(#{$elements-per-row}) {
      border-bottom-left-radius: $border-radius;
    }

    .sel-with-ic-icon-container {
      width: 100%;
      padding: 10px;
    }
    &:not(.select-with-icon-dummy):not(.select-with-icon-grid-item--disabled) {
      cursor: pointer;

      &.select-with-icon-is-selected {
        background-color: $background-color-selected;
        border-color: $border-color-selected;
        color: $text-color-selected;
        fill: $text-color-selected;
        z-index: 999;
      }
      &:hover {
        background-color: $background-color-hover;
        fill: $text-color-hover;
        border-color: $border-color-hover;
        z-index: 999;
      }
    }
    &--disabled {
      cursor: not-allowed;
      opacity: $theme-controls-disabled-opacity;
    }
    .select-with-icon-label {
      margin-top: 16px;
    }
    .select-with-icon-inner {
      height: auto;
      min-height: 88px;
    }
  }
}
.select-with-icon-row .select-with-icon-pro-more {
  .select-with-icon-pro-more-label {
    padding: 0 2px;
    font-size: 11px;
    font-weight: 500;
    white-space: nowrap;
    line-height: 1.4;
    text-align: center;
    color: #1989fa;
  }
  &:hover .select-with-icon-pro-more-label {
    color: #fff;
  }
}
</style>
