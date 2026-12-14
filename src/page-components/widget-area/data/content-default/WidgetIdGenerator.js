import { ELEMENTS } from '@/page-components/components-list';
import { WIDGET_AREAS } from '@/store/constants';
import store from '@/store';
import _ from '@/common/utils/lodash';
import Vue from 'vue';

export default class WidgetIdGenerator {
  constructor({ parentId }) {
    this.parentId = parentId;
    this.initiateStoreData();
  }
  get storeHelper() {
    return Vue.$app.sidebar;
  }
  initiateStoreData() {
    let allNodesById = store.getters['page/allNodesById'];
    let parentNode = allNodesById[this.parentId];
    let parentType = parentNode.type;

    this.allNodesById = allNodesById;
    this.parentType = parentType;
  }

  getWidgetAreasForCurrentType() {
    let widgetAreasRaw = store.getters[`site/${WIDGET_AREAS}`];
    let widgetAreasForCurrentType = [];
    _.each(widgetAreasRaw, (widgetAreaData, widgetAreaId) => {
      if (_.get(widgetAreaData, 'type') === this.parentType) {
        widgetAreasForCurrentType.push({
          ...widgetAreaData,
          id: widgetAreaId,
        });
      }
    });
    return widgetAreasForCurrentType;
  }
  static getWidgetAreaIndex(widgetArea) {
    let widgetAreaIdRegex = /.+-(\d+)/g;
    let match = widgetAreaIdRegex.exec(widgetArea);
    let index = _.get(match, [1], null);
    if (!(index || index === 0)) {
      return null;
    }

    return Number(index);
  }
  getInUseWidgetAreasIds() {
    let inUseWidgetAreasIds = [];
    _.each(this.allNodesById, (node, nodeId) => {
      let nodeName = _.get(node, 'name');
      let nodeType = _.get(node, 'type');
      if (nodeName === ELEMENTS.WIDGET_AREA && nodeType === this.parentType) {
        let inUseModelId = this.storeHelper.getLocalProp(
          'widgetAreaId',
          undefined,
          {
            nodeId,
          },
        );
        let widgetAreaId = WidgetIdGenerator.getWidgetAreaIndex(inUseModelId);
        if (
          (widgetAreaId || widgetAreaId === 0) &&
          !inUseWidgetAreasIds.includes(widgetAreaId)
        ) {
          inUseWidgetAreasIds.push(widgetAreaId);
        }
      }
    });
    return inUseWidgetAreasIds;
  }
  static getNewWidgetAreaId(widgetAreasForCurrentType, freeWidgetAreas) {
    let newWidgetAreaId;
    if (freeWidgetAreas.length === 0) {
      let newWidgetArea = widgetAreasForCurrentType.reduce(
        (acc, widgetArea) => {
          if (widgetArea.index > acc.index) {
            return widgetArea;
          }
        },
        { index: Number.MIN_VALUE },
      );

      newWidgetAreaId = _.get(newWidgetArea, 'id');
    } else {
      let sortedFreeWidgetAreas = freeWidgetAreas.sort((a, b) => {
        return a - b;
      });

      let firstFreeWidgetArea = sortedFreeWidgetAreas[0];
      newWidgetAreaId = _.get(firstFreeWidgetArea, 'id');
    }

    return newWidgetAreaId;
  }
  get() {
    let widgetAreasForCurrentType = this.getWidgetAreasForCurrentType();

    let inUseWidgetAreasIds = this.getInUseWidgetAreasIds();

    let freeWidgetAreas = widgetAreasForCurrentType.filter(widgetArea => {
      return !inUseWidgetAreasIds.includes(widgetArea.index);
    });

    let newWidgetAreaId = WidgetIdGenerator.getNewWidgetAreaId(
      widgetAreasForCurrentType,
      freeWidgetAreas,
    );

    return newWidgetAreaId;
  }
}
