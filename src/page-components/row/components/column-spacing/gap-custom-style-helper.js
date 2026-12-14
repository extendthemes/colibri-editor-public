import _ from '@/common/utils/lodash';

export default class GapCustomStyleHelper {
  constructor(
    { columnsIds, outerStyledComponent, innerStyledComponent },
    vNode,
  ) {
    this.columnsIds = columnsIds;
    this.firstColumnId = _.get(columnsIds, '[0]');
    this.outerStyledComponent = outerStyledComponent;
    this.innerStyledComponent = innerStyledComponent;
    this.vNode = vNode;
  }
  getControlData(normalData) {
    return {
      ...normalData,
      custom: this.getStyleStoreData(),
    };
  }
  getStyleStoreData() {
    let data = {
      horizontalGap: this.getHorizontalGap(),
      horizontalInnerGap: this.getHorizontalInnerGap(),
      verticalGap: this.getVerticalGap(),
      verticalInnerGap: this.getVerticalInnerGap(),
    };
    return data;
  }
  getHorizontalGap() {
    let options = {
      nodeId: this.firstColumnId,
      styledComponent: this.outerStyledComponent,
    };
    return this.vNode.getStyle('padding.left', {}, options);
  }
  getHorizontalInnerGap() {
    let options = {
      nodeId: this.firstColumnId,
      styledComponent: this.innerStyledComponent,
    };
    return this.vNode.getStyle('padding.left', {}, options);
  }
  getVerticalGap() {
    let options = {
      nodeId: this.firstColumnId,
      styledComponent: this.outerStyledComponent,
    };
    return this.vNode.getStyle('padding.top', {}, options);
  }
  getVerticalInnerGap() {
    let options = {
      nodeId: this.firstColumnId,
      styledComponent: this.innerStyledComponent,
    };
    return this.vNode.getStyle('padding.top', {}, options);
  }
  extractDataFromChangeEvent($event) {
    let data = {};
    if ($event.path) {
      data = _.set({}, $event.path, $event.value);
    } else {
      data = $event.value;
    }
    return data;
  }
  updateStyleDataInStore($event) {
    let data = this.extractDataFromChangeEvent($event);
    let customValues = _.get(data, 'custom', {});
    let normalValues = _.cloneDeep(data);
    try {
      delete normalValues.custom;
    } catch (e) {}
    this.customValues = customValues;
    this.normalValues = normalValues;

    this.updateCustomDataInStore();
  }
  getNormalValue() {
    return this.normalValues;
  }

  updateCustomDataInStore() {
    _.each(this.customValues, (gapValue, gapName) => {
      switch (gapName) {
        case 'horizontalGap':
          this.setHorizontalColumnGap(gapValue);
          break;
        case 'horizontalInnerGap':
          this.setHorizontalInnerGap(gapValue);
          break;
        case 'verticalGap':
          this.setVerticalColumnGap(gapValue);
          break;
        case 'verticalInnerGap':
          this.setVerticalInnerGap(gapValue);
          break;
      }
    });
  }
  setHorizontalColumnGap(gapValue) {
    this.columnsIds.forEach(columnId => {
      let options = {
        nodeId: columnId,
        styledComponent: this.outerStyledComponent,
      };

      this.vNode.setStyle('padding.left', gapValue, options);
      this.vNode.setStyle('padding.right', gapValue, options);
    });
  }
  setHorizontalInnerGap(gapValue) {
    this.columnsIds.forEach(columnId => {
      let options = {
        nodeId: columnId,
        styledComponent: this.innerStyledComponent,
      };

      this.vNode.setStyle('padding.left', gapValue, options);
      this.vNode.setStyle('padding.right', gapValue, options);
    });
  }
  setVerticalColumnGap(gapValue) {
    this.columnsIds.forEach(columnId => {
      let options = {
        nodeId: columnId,
        styledComponent: this.outerStyledComponent,
      };

      this.vNode.setStyle('padding.top', gapValue, options);
      this.vNode.setStyle('padding.bottom', gapValue, options);
    });
  }
  setVerticalInnerGap(gapValue) {
    this.columnsIds.forEach(columnId => {
      let options = {
        nodeId: columnId,
        styledComponent: this.innerStyledComponent,
      };

      this.vNode.setStyle('padding.top', gapValue, options);
      this.vNode.setStyle('padding.bottom', gapValue, options);
    });
  }
}
