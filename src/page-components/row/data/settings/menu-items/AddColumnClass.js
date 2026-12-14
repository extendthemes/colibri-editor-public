import { Row } from '@/page-components/row/index';
import { AddColumnMethods } from '@/page-components/row/ui/mixins/add-column';

class AddColumnClass {
  constructor(vNode, rowModel) {
    this.vNode = vNode;
    this.rowModel = rowModel;
    this.rowNodeId = this.rowModel.id;
    this.add();
  }
  add() {
    let element = AddColumnMethods.getColumnElement(
      this.rowModel,
      this.layoutType(),
      undefined,
      this.vNode,
    );
    this.vNode.$store.dispatch('page/ADD_NODE', {
      element,
      parentId: this.rowNodeId,
    });
  }
  layoutType() {
    let equalWidth = this.vNode.getProp('layout.equalWidth', false, {
      nodeId: this.rowNodeId,
    });
    if (equalWidth) {
      return Row.LayoutTypes.GRID;
    } else {
      return Row.LayoutTypes.COLUMNS;
    }
  }
}

export default AddColumnClass;
