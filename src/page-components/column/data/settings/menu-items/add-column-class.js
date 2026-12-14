import { Row } from '@/page-components/row/index';
import { AddColumnMethods } from '@/page-components/row/ui/mixins/add-column';

class AddColumnClass {
  constructor(vNode) {
    this.vNode = vNode;
    this.add();
  }
  add() {
    let insertIndex = this.getColumnIndex() + 1;
    let element = AddColumnMethods.getColumnElement(
      this.rowModel(),
      this.layoutType(),
      insertIndex,
      this.vNode,
    );
    this.vNode.$store.dispatch('page/ADD_NODE', {
      element,
      parentId: this.vNode.model.parentId,
      after: this.vNode.modelId,
    });
  }
  getColumnIndex() {
    let columns = this.rowModel().children;
    let columnIndex = 0;
    columns.forEach((column, index) => {
      if (column.id === this.vNode.model.id) {
        columnIndex = index;
      }
    });

    return columnIndex;
  }
  rowModel() {
    let allNodesById = this.vNode.$store.getters['page/allNodesById'];
    let rowId = this.vNode.model.parentId;
    let row = allNodesById[rowId];
    return row;
  }
  equalWidth() {
    let parentModelId = this.rowModel().id;
    let equalWidth = this.vNode.getProp('layout.equalWidth', false, {
      nodeId: parentModelId,
    });
    return equalWidth;
  }
  layoutType() {
    let equalWidth = this.equalWidth();
    if (equalWidth) {
      return Row.LayoutTypes.GRID;
    } else {
      return Row.LayoutTypes.COLUMNS;
    }
  }
}

export default AddColumnClass;
