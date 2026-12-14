<template>
  <div
    v-sortable="rowSortableOptions"
    class="preview-container">
    <div
      v-sortable="columnSortableOptions"
      v-for="(row, rowId) in rows"
      :key="rowId"
      :class="rowClasses(rowId)"
      :data-row-id="rowId">
      <column-preview
        v-for="(item) in getRowOrderedCols(row)"
        :key="item.id"
        :data="item"
        :row-id="rowId"
        :column-id="item.id"
        :is-current-column="currentColumnId === item.id"
        :gap-sizes="row.gapSizes"
        :horizontal-gap-value="row.horizontalGapValue"
        :vertical-gap-value="row.verticalGapValue"
        :type="row.layoutType"
        :items-per-row="row.itemsPerRow"
        :show-edit-button="!showRowOverlay"
        :index="getColumnIndex(row,item)"
        class="element-list-preview-column"/>
      <div
        v-if="showRowOverlay"
        class="element-list-preview-row-overlay align-items-center justify-content-center"
        @click="handleRowClick(rowId)"
        @mouseover="handleRowHover(rowId)">
        <svgicon
          name="font-awesome/pencil-alt"
          width="16"
          height="16"/>
        <span
          class="preview-delete"
          @click="handleRowDelete(rowId, $event)">
          &times;
        </span>
      </div>
    </div>
  </div>
</template>

<script>
import ColumnPreview from './element-list-preview/ElementPreview';
import { DataModifiersMethods } from '@/common/mixins/data-modifiers';
import { SET_SELECTED_NODE } from '@/store/constants';
import HorizontalAlignProp from '@/common/node-structure/props/horizontal-align';
import { DELETE_NODE } from '@/store/constants';
import _ from '@/common/utils/lodash';

const baseSortableOptions = {
  sort: true,
  forceFallback: false,
  ghostClass: 'element-preview-sortable-ghost',
};

export default {
  name: 'ElementListPreview',
  components: {
    ColumnPreview,
  },
  mixins: [DataModifiersMethods],
  props: {
    rows: {
      type: Object,
      default() {
        return {};
      },
    },
    ancestor: false,
    showRowOverlay: {
      type: Boolean,
      default: false,
    },
    currentColumnId: {},
  },
  data() {
    return {
      columnSortableOptions: _.merge({}, baseSortableOptions, {
        group: {
          name: 'preview-column',
          put: ['preview-column'],
        },
        draggable: '.element-preview-container',
        onEnd: this.onAddColumn,
      }),
      rowSortableOptions: _.merge({}, baseSortableOptions, {
        group: {
          name: 'preview-row',
          put: ['preview-row'],
        },
        draggable: '.element-list-preview-row',
        onEnd: this.onAddRow,
      }),
    };
  },
  computed: {
    columnParams() {
      if (this.showRowOverlay) {
        return {};
      }
      return {
        'v-sortable': this.columnSortableOptions,
      };
    },
    selectedMedia() {
      return this.$store.getters['ui/selectedMedia'];
    },
    rowParams() {
      if (!this.showRowOverlay) {
        return {};
      }
      return {
        'v-sortable': this.rowSortableOptions,
      };
    },
  },

  methods: {
    onAddColumn(event) {


      let target = event.to.getAttribute('data-row-id');
      let modelId = event.item.__vue__.elementId;

      if (this.selectedMedia === 'desktop') {
        this.$store.dispatch('page/MOVE_NODE', {
          element: modelId,
          parentId: target,
          index: event.newIndex,
        });
      } else {
        this.changeNodeFlexOrder(modelId, event.newIndex);
      }
    },
    onAddRow(event) {
      let modelId = event.item.getAttribute('data-row-id');
      let model = _.get(this.$store.getters['page/allNodesById'], modelId);
      this.$store.dispatch('page/MOVE_NODE', {
        element: modelId,
        parentId: model.parentId,
        index: event.newIndex,
      });
    },
    onAdd(event) {
      if (this.showRowOverlay) {
        this.onAddRow(event);
      } else {
        this.onAddColumn(event);
      }
    },
    changeNodeFlexOrder(modelId, newIndex) {
      let byId = this.$store.getters['page/allNodesById'];
      let node = byId[modelId];
      let currentParent = byId[node.parentId];
      let sortedNodes = this.sortColumns(currentParent.children);
      let nodesIds = sortedNodes.map(item => item.id);
      let oldIndex = nodesIds.indexOf(modelId);

      nodesIds.splice(newIndex, 0, nodesIds.splice(oldIndex, 1)[0]);

      nodesIds.forEach((nodeId, index) => {
        this.setLocalStyle('order', index + 1, {
          styledComponent: 'outer',
          media: this.selectedMedia,
          nodeId,
        });
      });
    },
    getRowlayoutType(rowId) {
      let equalWidth = this.getProp('layout.equalWidth', '', {
        nodeId: rowId,
      });
      if (equalWidth) {
        return 'grid';
      } else {
        return 'columns';
      }
    },
    handleRowHover(rowId) {
      this.$colibri.setHoveredNode({ id: rowId });
    },
    handleRowClick(rowId) {
      this.$colibri.setSelectedNode({ id: rowId });
    },
    rowClasses(rowId) {
      let classes = [
        'flex-wrap',
        'h-row',
        'no-gutters',
        'element-list-preview-row',
      ];

      if (this.showRowOverlay) {
        classes.push('element-list-preview-row-has-overlay');
      }

      classes = classes.concat(this.getHorizontalAlignClasses(rowId));

      return classes;
    },
    getHorizontalAlignClasses(rowId) {
      let alignByMedia = this.getPropByMedia(
        `layout.horizontalAlign`,
        {},
        { nodeId: rowId },
      );

      let alignClasses = HorizontalAlignProp.computeHorizontalAlignClasses(
        alignByMedia,
      );

      return alignClasses;
    },
    handleRowDelete(rowId, $event) {
      $event.stopPropagation();
      this.$store.dispatch(`page/${DELETE_NODE}`, { id: rowId });
    },
    sortColumns(columnsModels) {
      return columnsModels.sort((col1, col2) => {
        let order1 = this.getLocalStyle('order', 0, {
          styledComponent: 'outer',
          media: this.selectedMedia,
          nodeId: col1.id,
        });

        let order2 = this.getLocalStyle('order', 0, {
          styledComponent: 'outer',
          media: this.selectedMedia,
          nodeId: col2.id,
        });

        return order1 - order2;
      });
    },
    getRowOrderedCols(row) {
      return this.sortColumns(_.cloneDeep(row.cols));
    },

    getDesktopColumnIndex(row, col) {
      let index = -1;
      _.each(row.cols, (_col, _index) => {
        if (_col.id === col.id) {
          index = _index;
        }
      });

      return index;
    },
    getMediaColumnIndex(row, col) {
      let index = _.findIndex(row.cols, (_col, _index) => {
        return _col.id === col.id;
      });
      let order =  this.getLocalStyle('order', index + 1, {
        styledComponent: 'outer',
        media: this.selectedMedia,
        nodeId: col.id,
      });

      return order - 1;
    },
    getColumnIndex(row, col) {
      if (this.selectedMedia === 'desktop') {
        return this.getDesktopColumnIndex(row, col);
      } else {
        return this.getMediaColumnIndex(row, col);
      }
    },
  },
};
</script>
<style scoped>
.element-list-preview-row {
  position: relative;
}
.element-list-preview-row:not(:last-child) {
  padding-bottom: 5px;
  border-bottom: 1px solid #dcdfe6;
  margin-bottom: 5px;
}
.element-list-preview-row-overlay {
  cursor: pointer;
  z-index: 99999;
  background-color: rgba(0, 0, 0, 0.3);
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  top: 0;
  display: none;
}
.element-list-preview-row:hover .element-list-preview-row-overlay {
  display: flex;
}
.element-list-preview-row-has-overlay .element-list-preview-column {
  pointer-events: none;
}
.element-list-preview-row-overlay:hover .preview-delete {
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
  z-index: 2;
}
</style>
