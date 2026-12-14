import _ from '@/common/utils/lodash';
import { Row } from '@/page-components/row/index';
import { shouldDisableUi } from '@/page-components/copyright/utils';
const LayoutPreviewUtilsMixin = {
  computed: {
    disabledUi() {
      return !!shouldDisableUi(this.selection);
    },
  },
  methods: {
    logRender(type) {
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
    getColumnWidth(id) {
      return this.getLocalStyle(
        'columnWidth',
        {},
        { nodeId: id, styledComponent: 'outer' },
      );
    },
    getColumnsData(rowId) {
      let nodesById = this.$store.getters['page/allNodesById'];
      let row = nodesById[rowId];
      let columns = _.get(row, 'children', []);
      let cols = [];
      _.each(columns, col => {
        cols.push({ id: col.id, width: this.getColumnWidth(col.id) });
      });
      return cols;
    },
    getPreviewStructure(rowsIds) {
      let rowsProperties = {};
      rowsIds.forEach(rowId => {
        let layout = this.getProp(
          `layout`,
          {},
          { nodeId: rowId, media: this.selectedMedia },
        );
        let layoutType = this.getRowlayoutType(rowId);
        rowsProperties[rowId] = {
          rowId,
          horizontalGapValue: layout.horizontalGap,
          verticalGapValue: layout.verticalGap,
          itemsPerRow: layout.itemsPerRow,
          gapSizes: Row.Ui.columnGapPreviewSizes,
          layoutType,
          cols: this.getColumnsData(rowId),
        };
      });

      return rowsProperties;
    },
  },
};

export { LayoutPreviewUtilsMixin };
