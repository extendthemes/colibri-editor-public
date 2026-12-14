import { getPreviewElementByModelId } from '@/common/utils/dom';
import _ from '@/common/utils/lodash';

var UiOptionsMenu = {
  props: {
    nodeId: -1,
  },
  data() {
    return {
      expanded: false,
      svgSize: '11',
      itemStyle: {},
      node: null,
    };
  },

  computed: {
    style() {
      return {
        top: 0,
        left: 0,
      };
    },
    selected() {
      return true;
    },

    hovered() {
      return true;
    },

    model() {
      return this.component.modelId;
    },

    isExpanded() {
      return false;
    },

    visibilityStyle() {},

    show() {
      return true;
    },

    optionsStyle() {
      let style = {};

      if (!this.isExpanded) {
        style['width'] = this.itemStyle.width;
      }

      return style;
    },

    component() {
      return this.node;
    },
  },

  methods: {
    getCurrentNode(event) {
      let id = this.getCurrentId(event);
      let node = getPreviewElementByModelId(id);
      let nodeVue = _.get(node, '__vue__', {});
      return nodeVue;
    },

    getCurrentId(event) {
      return jQuery(event.currentTarget)
        .parents('.h-component-overlay[node-id]')
        .attr('node-id');
    },

    setCurrentNode(event) {
      this.node = this.getCurrentNode(event);
    },

    menuClick(event) {
      event.preventDefault();
      event.stopImmediatePropagation();
    },

    hide() {
      this.expanded = false;
    },

    select() {
      this.component.select();
    },

    remove() {
      this.component.delete();
    },

    duplicate() {
      this.component.duplicate();
    },

    selectColumn(id) {
      this.component.selectParent();
    },
  },
};

export default UiOptionsMenu;
