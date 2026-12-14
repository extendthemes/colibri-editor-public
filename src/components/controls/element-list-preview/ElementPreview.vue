<template>
  <div
    :class="classes"
    :style="colStyle">
    <el-tooltip
      :content="tooltipContent"
      :disabled="tooltipDisabled"
      :manual="resizing"
      :value="resizing"
      class="item resize-tooltip"
      effect="dark"
      placement="top">
      <div
        :class="columnClasses"
        @mouseleave="showTooltip = false"
        @mouseenter="showTooltip = true; handleNodeHover();">
        <span
          class="preview-delete"
          @click="handlePreviewElementDelete">
          &times;
        </span>
        <span
          v-if="showEditButton"
          class="preview-edit"
          @click="handlePreviewElementEdit">
          <div class="element-preview-cursor-container"/>
          <template v-if="index !==-1">
            <span class="item-index">{{ index+1 }}</span>
          </template>
          <template v-if="index === -1">
            <svgicon
              height="16"
              name="font-awesome/pencil-alt"
              width="16"/>
          </template>
        </span>
      </div>
    </el-tooltip>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import { DELETE_NODE, SET_SELECTED_NODE } from '@/store/constants';
import { isNotEmptyButCanBeZero } from '@/common/utils';
import { columnWidthConfig } from '@/page-components/column/styles/column-width';
import { getPreviewBody } from '@/common/utils/dom';

let ColumnWidthTypes = columnWidthConfig.ColumnWidthTypes;
let defaultScaleRatio = 1;
export default {
  name: 'ElementPreview',
  props: {
    data: {
      type: Object,
    },
    gapSizes: {},
    horizontalGapValue: {},
    verticalGapValue: {},
    type: {},
    itemsPerRow: {},
    showEditButton: {
      type: Boolean,
      default: true,
    },
    isCurrentColumn: {
      type: Boolean,
      default: false,
    },
    rowId: {},
    columnId: {},
    index: {
      type: Number,
      default: -1,
    },
  },
  data() {
    return {
      widthScaleRatio: defaultScaleRatio,
      defaultPathNode: '',
      tooltip: '',
      resizing: false,
      showTooltip: false,
    };
  },
  computed: {
    columnWidth() {
      return this.data.width;
    },

    columnClasses() {
      let classes = [
        'element-preview-inner',
        'align-items-center',
        'd-flex',
        'justify-content-center',
      ];

      if (this.isCurrentColumn) {
        classes.push('current-column');
      }
      return classes;
    },
    elementId() {
      return this.data.id;
    },

    widthType() {
      return _.get(this.columnWidth, 'type');
    },

    columnStyle() {
      let style = {};
      if (this.widthType === 'custom') {
        style.width = this.width();
        style.flex = '0 0 auto';

        style.content = Math.random() + '';
      } else {
        style.flex = '1';
      }
      return style;
    },

    colStyle() {
      let style = this.type == 'grid' ? this.gridStyle() : this.columnStyle;
      let gapSize = this.getGapStyle();
      style = _.merge({}, style, gapSize);
      return style;
    },

    classes() {
      let classes = ['element-preview-container'];
      let mediaClasses = {};
      switch (this.$parent.selectedMedia) {
        case 'mobile':
          mediaClasses = {
            'h-col-12': !this.width,
            'h-col-auto': this.width,
          };
          break;
        default:
          mediaClasses = {
            'h-col': !this.width,
            'h-col-auto': this.width,
          };
      }

      classes = classes.concat(mediaClasses);

      return classes;
    },

    tooltipContent() {
      if (this.tooltip) {
        return this.tooltip;
      }
      if (this.type !== 'columns') {
        return null;
      }
      let widthType = _.get(this.columnWidth, 'type');
      switch (widthType) {
        case ColumnWidthTypes.FLEX_GROW:
          return 'Auto';
        case ColumnWidthTypes.FIT_TO_CONTENT:
          return 'Fit to content';
        case ColumnWidthTypes.CUSTOM:
          return this.unscaledWidth();
      }
    },

    tooltipDisabled() {
      if (this.type === 'columns') {
        return false;
      }

      return true;
    },

    forceRefreshData() {
      return {
        dumm1: this.rowPaddingAndBorder,
      };
    },
    rowPaddingAndBorder() {
    },
  },
  watch: {
  },
  mounted() {
  },
  beforeDestroy() {
  },
  created() {
  },
  methods: {
    resizableDirectiveOptions() {
      return {
        on: {
          resizestart: event => {
            this.updateWidthScaleRatio();
            this.resizing = true;
          },
          resizemove: (event, width) => {
            this.tooltip = this.unscaledWidth(width);
          },
          resizeend: (event, width) => {
            let target = event.target;
            target.style.width = '';
            this.$forceUpdate();
            this.$nextTick(() => {
              this.$nextTick(() => {
                this.resizing = false;
                this.tooltip = '';
              });
            });
          },
        },
        disabled: this.type == 'grid',
        isInSidebar: true,
        nodeId: this.elementId,
        widthScaleRatioGetter: () => {
          return this.widthScaleRatio;
        },
      };
    },

    gridStyle() {
      let style = {
        flex: '0 0 auto',
        width: `${100 / this.itemsPerRow}%`,
      };

      return style;
    },

    width() {
      let widthStyle = _.get(this.columnWidth, 'custom', {});
      if (
        !(
          isNotEmptyButCanBeZero(widthStyle.value) &&
          isNotEmptyButCanBeZero(widthStyle.unit)
        )
      ) {
        return null;
      }
      let width;

      if (widthStyle.unit === 'px') {
        width = `${widthStyle.value * this.widthScaleRatio}${widthStyle.unit}`;
      } else {
        width = `${widthStyle.value}${widthStyle.unit}`;
      }
      return width;
    },

    unscaledWidth(widthObj = false) {
      let widthStyle = _.get(
        widthObj ? widthObj : this.columnWidth,
        'custom',
        {},
      );
      if (
        !(
          isNotEmptyButCanBeZero(widthStyle.value) &&
          isNotEmptyButCanBeZero(widthStyle.unit)
        )
      ) {
        return null;
      }
      let width = `${widthStyle.value}${widthStyle.unit}`;
      return width;
    },

    updateWidthScaleRatio() {
      let sidebarRowContainer = document.querySelector(
        '.element-list-preview-row',
      );
      if (!sidebarRowContainer) {
        return;
      }
      let rowId = this.rowId;
      let widthStyle = _.get(this.columnWidth, 'custom', {});
      if (
        !(
          isNotEmptyButCanBeZero(widthStyle.value) &&
          isNotEmptyButCanBeZero(widthStyle.unit)
        )
      ) {
        this.widthScaleRatio = defaultScaleRatio;
        return;
      }

      let body = getPreviewBody();
      let rowOuter = body.querySelector(`[v-previewid="${rowId}"]`);
      let rowInner = rowOuter.querySelector(' .h-row');

      let rowStyle = window.getComputedStyle(rowInner);
      let rowWidth = parseFloat(rowStyle.getPropertyValue('width'));

      let rowWidthWithoutPaddingAndBorder =
        rowWidth -
        (parseFloat(rowStyle.paddingLeft) + parseFloat(rowStyle.paddingRight)) -
        (parseFloat(rowStyle.borderLeftWidth) +
          parseFloat(rowStyle.borderRightWidth));

      let sidebarRowStyle = window.getComputedStyle(sidebarRowContainer);
      let sidebarRowWidth = parseFloat(
        sidebarRowStyle.getPropertyValue('width'),
      );
      let ratio = sidebarRowWidth / rowWidthWithoutPaddingAndBorder;
      if (ratio) {
        this.widthScaleRatio = ratio;
      }
    },
    handleNodeHover() {
      this.$colibri.setHoveredNode({ id: this.elementId });
    },
    handlePreviewElementDelete() {
      this.$store.dispatch(`page/${DELETE_NODE}`, { id: this.elementId });
    },

    handlePreviewElementEdit() {
      this.$colibri.setSelectedNode({ id: this.elementId });
    },

    getGapStyle() {
      let style = {};

      let horizontalGapStyle = this.getHorizontalGapStyle();
      style = _.merge({}, style, horizontalGapStyle);

      if (this.type === 'grid') {
        let verticalGapStyle = this.getVerticalGapStyle();
        style = _.merge({}, style, verticalGapStyle);
      }

      return style;
    },
    getHorizontalGapStyle() {
      let horizontalGapSize = _.get(this.gapSizes, this.horizontalGapValue, '');

      let horizontalGapStyle = {
        paddingLeft: `calc(${horizontalGapSize} / 2)`,
        paddingRight: `calc(${horizontalGapSize} / 2)`,
      };

      return horizontalGapStyle;
    },
    getVerticalGapStyle() {
      let verticalGapSize = _.get(this.gapSizes, this.verticalGapValue, '');

      let verticalGapStyle = {
        paddingTop: `calc(${verticalGapSize} / 2)`,
        paddingBottom: `calc(${verticalGapSize} / 2)`,
      };
      return verticalGapStyle;
    },
  },
};
</script>

<style scoped>
.element-preview-container {
  height: 70px;
  display: inline-block;
}

.element-preview-inner:hover .preview-delete {
  visibility: visible;
}

.preview-delete {
  position: absolute;
  top: 0;
  right: 0;
  margin: 2px;
  visibility: hidden;
  font-size: 20px;
  line-height: 20px;
  cursor: pointer;
  z-index: 10;
}

.preview-edit {
  width: 100%;
  height: 100%;
  display: flex;
  position: relative;
  justify-content: center;
  align-items: center;
}

.element-preview-cursor-container {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 15px;
  cursor: pointer;
}

.item-index {
  font-size: 18px;
}
</style>
