import {
  applyColumnWidth,
  getPercentageColumn,
  getFitToContentColumn,
} from '@/page-components/column/utils';
import { Row } from '@/page-components/row/index';
import { defaultNodeStructure } from '@/common/node-structure/index';
import _ from '@/common/utils/lodash';
import { toFixedNoRounding } from '@/common/utils/math';
import { getPreviewDocument, getPreviewElementByModelId } from '@/common/utils/dom';
import columnWidthConfig from '@/page-components/column/styles/column-width';

let ColumnWidthTypes = columnWidthConfig.ColumnWidthTypes;

const addColumn = {
  methods: {
    getColumnElement(rowModel, layoutType, insertAtPosition, vNode) {
      if (!vNode) {
        vNode = this;
      }
      let element = { name: 'hop-column' };
      if (layoutType === Row.LayoutTypes.COLUMNS) {
        if (this.isSameRow(rowModel, insertAtPosition)) {
          element = this.getSameRowColumn(
            rowModel,
            layoutType,
            insertAtPosition,
            vNode,
            element,
          );

        } else {
          element = this.getColumnMultiRow(
            rowModel,
            layoutType,
            insertAtPosition,
            vNode,
            element,
          );
        }
      }


      return element;
    },
    getSameRowColumn(rowModel, layoutType, insertAtPosition, vNode, element) {
      let allColumnsAreCustomWidth = this.allColumnsAreCustomWidth(
        vNode,
        rowModel,
      );

      if (!allColumnsAreCustomWidth) {
        return this.getColumnSingleRowFitToContent(element);
      }

      let rowHasAvailableSpace = this.rowHasAvailableSpace(
        rowModel.id,
        insertAtPosition,
        this.getColumnNodesFromRowModel(rowModel),
      );
      if (rowHasAvailableSpace) {
        return this.getColumnMultiRow(
          rowModel,
          layoutType,
          insertAtPosition,
          vNode,
          element,
        );
      }

      return this.getColumnSingleRowCustomWidth(vNode, rowModel, element);
    },
    getColumnNodesFromRowModel(rowModel) {
      let columnsModelsIds = rowModel.children.map(model => model.id);
      let columnNodes = columnsModelsIds.map(columnModelId => {
        let node = getPreviewElementByModelId(columnModelId);
        if (!node) {
          throw 'Could not add column while not all elements are rendered';
        }
        return node;
      });
      return columnNodes;
    },
    isSameRow(rowModel) {
      let columnNodes = this.getColumnNodesFromRowModel(rowModel);

      let sameRow = this.nodesAreInTheSameRow(columnNodes);

      return sameRow;
    },
    rowHasAvailableSpace(rowId, insertAtPosition, columnNodes) {
      let rowInner = this.getRowInner(rowId);
      let dummyColumn = this.generateDummyColumn();

      this.insertDummyColumnInRow(rowInner, insertAtPosition, dummyColumn);

      if (insertAtPosition) {
        columnNodes.splice(insertAtPosition, 0, dummyColumn);
      } else {
        columnNodes.push(dummyColumn);
      }

      let thereIsAvailableSpace = this.nodesAreInTheSameRow(columnNodes);

      this.removeDummyColumnInRow(rowInner, dummyColumn);

      return thereIsAvailableSpace;
    },
    nodesAreInTheSameRow(nodes) {
      if (nodes.length === 0 || nodes.length === 1) {
        return true;
      }
      let rects = nodes.map(node => node.getBoundingClientRect());
      let rectsX = rects.map(rect => rect.x);

      let lastX = rectsX[0];
      let elementsAreInOrder = true;

      rectsX.forEach((x, index) => {
        if (index === 0) {
          return;
        }
        if (x <= lastX) {
          elementsAreInOrder = false;
        }
        lastX = x;
      });

      let sameRow = elementsAreInOrder;

      return sameRow;
    },
    removeDummyColumnInRow(rowInner, dummyColumn) {
      rowInner.removeChild(dummyColumn);
    },
    getColumnSingleRowCustomWidth(vNode, rowModel, element) {
      let widthPercentage = this.getColumnWidthAddMixinWithSingleRow(rowModel);
      this.singleRowUpdateAllColumnsWidth(vNode, rowModel, widthPercentage);
      let widthStyle = getPercentageColumn(widthPercentage);
      let column = this.applyColumnWidth(element, widthStyle);
      return column;
    },
    applyColumnWidth(baseData, widthStyle) {
      let column = {
        ...baseData,
        ...defaultNodeStructure({
          localStyle: applyColumnWidth({}, widthStyle),
        }),
      };
      return column;
    },
    getColumnSingleRowFitToContent(element) {
      let widthStyle = getFitToContentColumn();
      let column = this.applyColumnWidth(element, widthStyle);
      return column;
    },
    allColumnsAreCustomWidth(vNode, rowModel) {
      let columns = rowModel.children;
      let allAreCustomWidth = true;
      columns.forEach(column => {
        let columnId = _.get(column, 'id');
        let columnType = vNode.getStyle('columnWidth.type', '', {
          nodeId: columnId,
          styledComponent: 'outer',
          local: true,
        });
        if (columnType !== ColumnWidthTypes.CUSTOM) {
          allAreCustomWidth = false;
        }
      });

      return allAreCustomWidth;
    },
    getColumnWidthAddMixinWithSingleRow(rowModel) {
      let numberOfColumns = rowModel.children.length + 1;
      let widthPercentage = 100 / numberOfColumns;
      let roundedPercentage = parseFloat(toFixedNoRounding(widthPercentage, 2));
      return roundedPercentage;
    },
    singleRowUpdateAllColumnsWidth(vNode, rowModel, widthPercentage) {
      rowModel.children.forEach(model => {
        let modelId = model.id;

        let columnWidth = {
          type: ColumnWidthTypes.CUSTOM,
          custom: {
            value: widthPercentage,
            unit: '%',
          },
        };
        vNode.setLocalStyle('columnWidth', columnWidth, {
          nodeId: modelId,
          media: 'desktop',
          styledComponent: 'outer',
        });
      });
    },
    getColumnMultiRow(rowModel, layoutType, insertAtPosition, vNode, element) {
      let widthPercentage = this.getColumnWidthAddMixin(rowModel.id, insertAtPosition);
      let widthStyle;
      if (widthPercentage == 100) {
        widthStyle = this.getFirstColumnWidth(rowModel, vNode);
      } else {
        widthStyle = getPercentageColumn(widthPercentage);
      }

      return this.applyColumnWidth(element, widthStyle);
    },
    getFirstColumnWidth(rowModel, vNode) {
      let firstColumn = _.get(rowModel, 'children[0]');
      if (!firstColumn) {
        return;
      }
      return vNode.getLocalStyle(
        'columnWidth',
        {},
        { nodeId: firstColumn.id, media: 'desktop', styledComponent: 'outer' },
      );
    },
    getIframeDocument() {
      return getPreviewDocument();
    },
    generateDummyColumn() {
      let iframeDocument = this.getIframeDocument();
      let dummyColumn = iframeDocument.createElement('div');
      dummyColumn.setAttribute('id', 'h-dummy-column');
      dummyColumn.setAttribute('class', 'dummy-column');
      return dummyColumn;
    },
    insertDummyColumnInRow(rowInner, insertAtPosition, dummyColumn) {
      if (insertAtPosition !== undefined) {
        let beforeElement = null;

        let extraElements = 0;
        for (let i = 0; i < rowInner.children.length; i++) {
          if (i - extraElements === insertAtPosition - 1) {
            beforeElement = rowInner.children[i];
          }
        }
        beforeElement.insertAdjacentElement('afterEnd', dummyColumn);

      } else {
        rowInner.appendChild(dummyColumn);
      }
    },
    getRowInner(rowId) {
      let rowOuter = getPreviewElementByModelId(rowId);
      let rowInner = rowOuter.querySelector(' .h-row');
      return rowInner;
    },
    getColumnWidthAddMixin(rowId, insertAtPosition) {
      let rowInner = this.getRowInner(rowId);
      let dummyColumn = this.generateDummyColumn();

      this.insertDummyColumnInRow(rowInner, insertAtPosition, dummyColumn);

      let dummyColumnStyle = window.getComputedStyle(dummyColumn);
      let dummyColumnWidth = parseFloat(
        dummyColumnStyle.getPropertyValue('width'),
      );

      let rowStyle = window.getComputedStyle(rowInner);
      let rowWidth = parseFloat(rowStyle.getPropertyValue('width'));

      let rowWidthWithoutPaddingAndBorder =
        rowWidth -
        (parseFloat(rowStyle.paddingLeft) + parseFloat(rowStyle.paddingRight)) -
        (parseFloat(rowStyle.borderLeftWidth) +
          parseFloat(rowStyle.borderRightWidth));

      let onePercent = rowWidthWithoutPaddingAndBorder / 100;
      let columnPercentage = dummyColumnWidth / onePercent;
      rowInner.removeChild(dummyColumn);
      let columnPercentageTruncated = parseFloat(
        toFixedNoRounding(columnPercentage, 2),
      );
      return columnPercentageTruncated;
    },
  },
};
let AddColumnMethods = addColumn.methods;

export { AddColumnMethods };
export default addColumn;
