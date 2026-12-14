import { closePopovers, difference, findVueParent } from '@/common/utils';
import _ from '@/common/utils/lodash';
import {
  getDomNodeUniqueId,
  setActiveOverlays,
  setHoveredNode,
} from '@/page-components/utils';
import { SET_SELECTED_NODE_DOM_UUID } from '@/store/constants';

var BodyClassMixin = {
  methods: {
    addBodyClass(className) {
      document.body.classList.add(className);
    },

    removeBodyClass(className) {
      document.body.classList.remove(className);
    },
  },
};

var UiMixin = {
  mixins: [BodyClassMixin],
  data() {
    return {};
  },
  computed: {
    dragging() {
      return false;
    },

    highlighted() {
      return false;
    },

    settingsMenu() {
      return [];
    },

    selected() {
      return false;
    },

    hovered() {
      return _.get(this.model, 'meta.ui.isHovered');
    },

    childIsHovered() {
      return false;
    },
  },
  methods: {
    bodyHasClass(className) {
      return document.body.classList.contains(className);
    },

    uiRoot() {
      let selector = _.get(this.settings, 'overlay.selector', false);
      if (selector) {
        return this.$el.querySelector(selector) || this.$el;
      }
      return this.$el;
    },

    select() {
      if (this.componentRoot.canSelect()) {
        this.$colibri.setSelectedNode({
          id: this.componentRoot.modelId,
          domNode: event.currentTarget,
        });
      }
    },

    selectElement(event) {
      closePopovers();
      if (this.componentRoot.canSelect()) {
        event.stopImmediatePropagation();
        this.componentRoot.select();
      }
    },

    canSelect() {
      let canSelect =
        !this.isPreview &&
        this.disabledUi !== true &&
        !this.bodyHasClass('h-ui-dragging') &&
        !this.bodyHasClass('h-disable-select');
      return canSelect;
    },

    canHover() {
      let canHover = !this.isPreview && this.disabledUi !== true && !this.bodyHasClass('h-disable-hover');
      return canHover;
    },

    setCanSelect(value) {
      if (value) {
        this.removeBodyClass('h-disable-select');
      } else {
        this.addBodyClass('h-disable-select');
      }
    },

    setCanHover(value) {
      if (value) {
        this.removeBodyClass('h-disable-hover');
      } else {
        this.addBodyClass('h-disable-hover');
      }
    },

    mouseoverElement(event) {
      if (this.componentRoot.canHover()) {
        this.$colibri.setHoveredNode({
          domNode: event.currentTarget,
          id: this.componentRoot.modelId,
        });

        event.preventDefault();
        event.stopImmediatePropagation();

        this.$store._vm.$emit('updateOverlays');
      }
    },

    mouseoutElement(event) {
      if (this.componentRoot.canHover()) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
  },

  mounted() {
    if (this.isPreview) {
      return;
    }
    let root = this.uiRoot();
    root.addEventListener('click', this.selectElement);
    root.addEventListener('mouseover', this.mouseoverElement);
    root.addEventListener('mouseout', this.mouseoutElement);
  },

  beforeDestroy() {
    if (this.isPreview) {
      return;
    }
    let root = this.uiRoot();
    root.removeEventListener('click', this.selectElement);
    root.removeEventListener('mouseover', this.mouseoverElement);
    root.removeEventListener('mouseout', this.mouseoutElement);
  },
};

export default UiMixin;
export { BodyClassMixin };
