import Popper from 'popper.js';
import _ from '@/common/utils/lodash';
import { PopperDefaultsForOverlays as PopperDefaults } from '@/components/page-frame/overlays/popper-mixin';
import { ZIndexGroups } from '@/common/utils/zindex';
import { getNodeSetting } from '@/common/node-structure/structure';
import { ELEMENTS } from '@/page-components/components-list';
import { applyDomUuid, isSectionLike } from '@/page-components/utils';
import { findVueParent } from '@/common/utils';
import { OverlayDropdown } from '@/components/page-frame/overlays/Overlays';

let classMap = {
  [ELEMENTS.COLUMN]: 'h-ui-col',
  [ELEMENTS.ROW]: 'h-ui-row',
  [ELEMENTS.SECTION]: 'h-ui-section',
};

const OverlayMenuTypes = {
  TOP_SETTINGS: 'top-settings-menu',
  LOOP_SETTINGS: 'loop-settings-menu',
  SETTINGS: 'settings-menu',
  COLUMN: 'column-menu',
  ROW: 'row-menu',
};

const MenuTypesByClass = {
  [OverlayMenuTypes.TOP_SETTINGS]: OverlayMenuTypes.ROW,
  [OverlayMenuTypes.LOOP_SETTINGS]: OverlayMenuTypes.ROW,
};

var OverlaysMixin = {
  data() {
    return {
      overlays: [],
      poppers: {},
      currentPoppers: [],
      selectedPopper: false,
    };
  },
  computed: {
    selectedNodeId() {
      return this.$store.getters['page/selectedNodeId'];
    },
    selectedNodeDomUuid() {
      let node = this.$store.getters['page/selectedNodeDomUuid'];
      return node;
    },
    hoveredSectionId() {
      return this.$store.getters['page/hoveredSectionId'];
    },
    hoveredNodeId() {
      return this.$store.getters['page/hoveredNodeId'];
    },
    nodesUpdatedTrigger() {
      return this.$store.getters['page/nodesUpdatedTrigger'];
    },
    activeOverlays() {
      let overlays = this.$store.getters['page/activeOverlays'];
      return overlays;
    },
    showContextMenu() {
      return this.$store.getters['ui/showContextMenu'];
    },
  },

  created() {
    this.cache = {};
    this.ZIndexGroups = ZIndexGroups;
    this.updateOverlaysDelayed = _.throttle(this.updateOverlays, 20, {
      leading: true,
      trailing: true,
    });
    this.updateOverlaysDebounced = _.debounce(this.updateOverlays, 20);
    this.$store._vm.$on('updateOverlays', this.handleOverlaysUpdate);
  },

  mounted() {
    this.overlaysHolder = document.querySelector('#colibri-overlays-holder');
    window.addEventListener(
      'transitionend',
      this.updateOverlaysTransitionEnd,
      false,
    );
  },

  beforeDestroy() {
    try {
      if (this.updateOverlaysDelayed) {
        this.updateOverlaysDelayed.cancel();
      }
    } catch (e) {}
    try {
      if (this.updateOverlaysDebounced) {
        this.updateOverlaysDebounced.cancel();
      }
    } catch (e) {}
    document.removeEventListener('mousemove', this.updateOverlaysDelayed);
    document.removeEventListener(
      'transitionend',
      this.updateOverlaysTransitionEnd,
      false,
    );
  },

  watch: {
    selectedNodeDomUuid() {
      this.updateActiveOverlays(this.activeOverlays);
    },

    activeOverlays(value, oldValue) {
      let oldIds = _.map(value, this.uuid);
      let newIds = _.map(oldValue, this.uuid);
      if (!_.isEqual(oldIds, newIds)) {
        this.updateActiveOverlays(value);
      }
    },

    showContextMenu(value) {
      let menu = OverlayDropdown.getInstance(this.composeId(value));
      let event = value.event;
      if (menu) {
        let rect = {
          left: event.clientX - 10,
          right: event.clientX,
          top: event.clientY + 10,
          bottom: event.clientY + 10,
        };
        menu.showMenu(rect);
      }
    },
  },
  methods: {
    uuid(node) {
      return node.id + '-' + node.domuuid;
    },
    getSelectedNode(id) {
      return _.get(this.$store.getters['page/allNodesById'], id, false);
    },
    pageHasSidebar() {
      if (this._pageHasSidebar === undefined) {
        this._pageHasSidebar = !!document.querySelector('[v-previewid*="-s"]');
      }
      return this._pageHasSidebar;
    },
    updateColumnOverlay(vNode) {
      try {
        this.$store.dispatch('page/SET_HOVERED_NODE', vNode.model.id);
        this.updateActiveOverlays(this.activeOverlays);
      } catch (e) {
        console.error('error in updateColumnOverlay', e);
      }
    },
    getUniqueSelectedNode() {
      return applyDomUuid(
        this.getSelectedNode(this.selectedNodeId),
        this.selectedNodeDomUuid,
      );
    },
    setCache(key, value) {
      this.cache[key] = value;
    },
    getCache(key) {
      return this.cache[key];
    },
    findVisibleNode(selector) {
      let nodes = document.querySelectorAll(selector);
      return (
        _.find(nodes, node => node.getBoundingClientRect().width > 0) ||
        nodes[0] ||
        null
      );
    },
    updateActiveOverlays(value) {
      let overlays = value;
      try {
        let currentSection;
        if (!value || value.length == 0) {
          currentSection =
            this.hoveredSectionId == -1 ? false : this.hoveredSectionId;
        } else {
          currentSection = _.get(value, '[0].id', false);
        }

        let overlaysDetails = this.getOverlaysDetails(overlays, currentSection);

        if (this.selectedNodeDomUuid != -1) {
          let hasSelected = _.find(overlays, {
            domuuid: this.selectedNodeDomUuid,
          });

          if (!hasSelected) {
            let selectedNode = this.getUniqueSelectedNode();
            overlaysDetails = this.getOverlaysDetails([selectedNode]).concat(
              overlaysDetails,
            );
          }
        }
        this.renderOverlays(overlaysDetails);
      } catch (e) {
        console.error('error', e);
      }
    },

    menuClass(menuComponent) {
      let name = menuComponent;
      if (_.isObjectLike(menuComponent)) {
        name = menuComponent.name;
      }
      let newName = _.kebabCase(name);
      return newName;
    },

    overlayId(overlay) {
      return overlay.id;
    },

    ensureOverlays(overlays) {
      let holder = this.overlaysHolder;
      _.each(holder.children, node => {
        node.setAttribute('data-ui-disabled', 'true');
      });

      _.each(overlays, overlay => {
        let overlayDomNode = holder.querySelector(
          '#' + this.overlayId(overlay),
        );
        let overlayOptions = {
          getVNode: selector => {
            let { vNode } = this.getNodeOverlayData(selector);
            return vNode;
          },
          onHover: (event, vNode) => {
            this.updateColumnOverlay(vNode);
          },
          id: overlay.id,
          selector: overlay.selector,
          modelName: overlay.model.name,
        };

        if (!overlayDomNode) {
          let templateNode = this.getOverlayTemplateNode(overlay);
          if (templateNode) {
            let newOverlayNode = jQuery(templateNode).clone(true)[0];

            newOverlayNode.setAttribute('id', this.overlayId(overlay));
            newOverlayNode.setAttribute('node-id', overlay.model.id);

            holder.appendChild(newOverlayNode);
            overlayDomNode = newOverlayNode;
          }
        }

        if (overlayDomNode) {
          this.updateDropdown(overlayDomNode, overlay, overlayOptions);
          overlayDomNode.removeAttribute('data-ui-disabled');
        }
      });
    },

    getOverlayTemplateNode(overlay) {
      let menuSel = '.' + overlay.menuClass;
      let templateNode = document.querySelector(
        '#colibri-overlays-templates ' + menuSel,
      );
      return templateNode;
    },

    getOverlayMenuVue(overlay) {
      let templateNode = this.getOverlayTemplateNode(overlay);
      let menu = templateNode
        ? templateNode.querySelector('.h-component-menu')
        : null;
      return _.get(menu, '__vue__', null);
    },

    updateDropdown(overlayDomNode, overlay, options) {
      let menu = OverlayDropdown.getInstance(overlay.id);
      if (!menu) {
        let $node = jQuery(overlayDomNode);
        let $item = $node.find('.h-component-menu-option--main');
        menu = new OverlayDropdown({
          $button: $item,
          ...options,
        });
      } else {
        menu.updateSettings(options);
      }
    },

    handleOverlaysUpdate({ delay = true, debounce = false } = {}) {
      if (delay) {
        this.updateOverlaysDelayed();
      } else {
        if (debounce) {
          this.updateOverlaysDebounced();
        } else {
          this.updateOverlays();
        }
      }
    },
    isSelectedNode(overlay) {
      let isSelected = this.selectedNodeId == overlay.id;
      if (this.selectedNodeDomUuid && this.selectedNodeDomUuid !== -1) {
        return isSelected && this.selectedNodeDomUuid == overlay.domuuid;
      }
      return isSelected;
    },

    getOverlayDomNodeRect({ id }) {
      let holder = this.overlaysHolder;
      let overlayNode = holder.querySelector('#' + id + ' > *');
      let overlayRect = this.cloneRect({});
      if (overlayNode) {
        overlayRect = overlayNode.getBoundingClientRect();
      }
      return overlayRect;
    },

    getOverlaysDetails(activeOverlays, rootId) {
      let overlays = activeOverlays;
      let details = [];
      let total = overlays.length - 1;
      let parent = null;
      let zIndex = -1;
      _.each(overlays, (overlay, index) => {
        index = parseInt(index);

        let selector = this.getOverlayNodeSelector(overlay, parent);
        let { vNode, menuClass } = this.getNodeOverlayData(selector);
        if (!vNode) {
          return;
        }
        zIndex = ZIndexGroups.OVERLAYS + index + 1;

        let isHovered = this.hoveredNodeId == overlay.id;
        let isSelected = this.isSelectedNode(overlay);
        let isSectionType = isSectionLike(overlay.name);
        let isSection = isSectionType;

        let showOnLeft = isSection && this.pageHasSidebar();

        let isHoveredParent = false;
        let isHoveredOther = !isHovered && !isHoveredParent;
        let childIsHovered = index < total;
        let isLayout = this.isLayout(overlay) || isSection;

        if (isHovered) {
          zIndex = ZIndexGroups.OVERLAYS + 1000;
        }

        let overlayId = this.composeId(overlay);
        details.push({
          vNode,
          id: overlayId,
          selector,
          model: overlay,
          parentModel: parent,
          menuClass,
          rootId,
          zIndex,
          flags: {
            isSectionType,
            isSection,
            showOnLeft,
            isLayout,
            isSelected,
            isHovered,
            childIsHovered,
            isHoveredOther,
            isHoveredParent,
          },
        });
        parent = overlay;
      });
      return details;
    },
    isLayout(node) {
      return (
        _.indexOf(
          [ELEMENTS.ROW, ELEMENTS.COLUMN, ELEMENTS.SECTION],
          node.name,
        ) != -1
      );
    },

    updateOverlaysTransitionEnd() {
      this.$store._vm.$emit('updateOverlays', { delay: false, debounce: true });
    },

    updateOverlays() {
      if (this.currentPoppers) {
        _.each(this.currentPoppers, popper => {
          popper.scheduleUpdate();
        });
      }
    },

    getNodeOverlayData(selector) {
      let data = this.getCache(selector);
      if (
        data &&
        !_.get(data, 'vNode._isDestroyed') &&
        data.overlayNode.getBoundingClientRect().width > 0
      ) {
        return data;
      }

      let overlayNode = this.findVisibleNode(selector);
      let vueEl = findVueParent(overlayNode);

      if (vueEl && vueEl.__vue__) {
        let vue = vueEl.__vue__;
        let menuComponent = _.get(
          vue.$options,
          'settings.ui.menuComponent',
          null,
        );

        if (menuComponent == null) {
          menuComponent = _.get(
            vue.$options,
            'ui.menuComponent',
            'SettingsMenu',
          );
        }

        let menuClass = this.menuClass(menuComponent);

        let overlayButton = overlayNode.querySelector('.settings-dropdown');
        if (!overlayButton) {
          overlayButton = overlayNode;
        }
        data = {
          overlayNode: overlayButton,
          vNode: vue,
          menuClass,
        };
      } else {
        return {};
      }

      this.setCache(selector, data);

      return data;
    },

    disablePoppers() {
      _.each(this.poppers, (popper, name) => {
        if (name != 'selectedNode') {
          popper.disableEventListeners();
        }
      });
    },

    cleanSelectedNode() {
      _.each(
        document.querySelectorAll('.h-component-inner-outline.h-ui-selected'),
        el => {
          el.classList.remove('h-ui-selected');
        },
      );
    },

    cleanOverlays() {
      this.cleanSelectedNode();
      _.each(document.querySelectorAll('.h-ui-show-outline'), el => {
        el.classList.remove('h-ui-show-outline');
      });

      _.each(
        document.querySelectorAll('.h-component-inner-outline-show'),
        el => {
          el.classList.remove('h-component-inner-outline-show');
        },
      );
    },

    outlineClasses({ flags, model }) {
      let name = _.get(model, 'name', false);
      let elementClass = _.get(
        classMap,
        name,
        flags.isSection ? classMap[ELEMENTS.SECTION] : false,
      );

      let classes = {
        [elementClass]: true,
        'h-ui-selected': flags.isSelected,
        'h-ui-hovered': flags.isHovered,
        'h-ui-layout': flags.isLayout,
      };

      if (
        flags.isHovered ||
        flags.isSelected ||
        (flags.isHoveredParent && name == ELEMENTS.ROW) ||
        flags.isSection
      ) {
        classes['h-component-inner-outline-show'] = true;
      }

      return _.keys(_.pickBy(classes, _.identity));
    },

    overlayClasses({ flags, model, menuClass }) {
      let name = _.get(model, 'name', false);
      let elementClass = _.get(classMap, name, menuClass);
      let index = flags.index || 0;
      let classes = {};

      if (elementClass) {
        classes = {
          ...classes,
          [elementClass]: true,
        };
      }
      let nameClass = `h-ui-for-${name}`;
      classes = {
        ...classes,
        [nameClass]: true,
        'h-ui-hovered-parent': flags.isHoveredParent,
        'h-ui-selected': flags.isSelected,
        'h-ui-layout': flags.isLayout,
      };

      if (!flags.isSelected) {
        classes['h-ui-child-is-hovered'] = flags.childIsHovered;
        classes['h-ui-hovered-other'] = flags.isHoveredOther;
        classes['h-ui-hovered'] = flags.isHovered;
      }

      let classesArr = _.keys(_.pickBy(classes, _.identity));

      if (classesArr.length) {
        classesArr.push('h-ui-show-outline');
      }

      return classesArr;
    },

    updateOutline(overlayData) {
      let { model, flags, selector } = overlayData;
      let { name } = model;

      let element = this.findVisibleNode(selector);

      let outlineNode =
        element && element.querySelector('.h-component-inner-outline');

      if (!outlineNode) {
        return;
      }

      if (element && flags.isSectionType) {
        let rect = element.getBoundingClientRect();

        if (
          element.previousElementSibling &&
          element.previousElementSibling.hasAttribute('v-previewid')
        ) {
          let prevSection = element.previousElementSibling.getBoundingClientRect();
          if (prevSection.bottom > rect.top + 50) {
            outlineNode.style.marginTop = prevSection.height + 'px';
          } else {
            outlineNode.style.marginTop = 'none';
          }
        }
      }

      let outlineCls = this.outlineClasses({ flags, model });
      outlineNode.setAttribute('class', 'h-component-inner-outline');

      _.each(outlineCls, cls => {
        outlineNode.classList.add(cls);
      });
    },

    composeId(model) {
      return 'overlay-' + model.id + '-' + model.domuuid + '-' + model.name;
    },

    updateOverlayNode(overlayData) {
      let { model, selector } = overlayData;

      let overlay = document.querySelector('#' + this.composeId(model));
      if (!overlay) {
        return;
      }

      let overlayCls = this.overlayClasses(overlayData);
      overlay.setAttribute('class', 'h-component-overlay');

      let node = this.findVisibleNode(selector);
      if (node) {
        if (jQuery(node).parents('.h-ui-panel').length) {
          overlayCls.push('h-ui-inside-panel');
        }
      }

      _.each(overlayCls, cls => {
        overlay.classList.add(cls);
      });

      return overlay;
    },

    getOverlayNodeSelector({ name, id, domuuid }, parentModel) {
      let overlaySelector = getNodeSetting(name, 'overlay.selector', '');
      let parentSelector = '';

      if (parentModel) {
        parentSelector = `[v-previewId="${parentModel.id}"] `;
      }

      let domSelector = '';
      if (domuuid && domuuid != -1) {
        domSelector = `[v-uuid="${domuuid}"]`;
      }

      let nodeSelector =
        `${parentSelector}[v-previewId="${id}"]${domSelector}` +
        (overlaySelector ? `> ${overlaySelector}` : '');
      return nodeSelector;
    },

    computeOverlapOffset(current, previous, type) {
      if (!previous) {
        return { rect: current };
      }

      let min = 10;
      let { diffX, diffY, x, y } = this.getOverlapXY(current, previous);

      if (x * y == 0) {
        return { rect: current };
      }


      let offsetDiff = {
        x: diffX > min ? 0 : min - diffX,
        y: diffY > min ? 0 : min - diffY,
      };

      let menuTypeOffsets = {};
      switch (type) {
        case OverlayMenuTypes.COLUMN:
          menuTypeOffsets = {
            top: -offsetDiff.y,
            left: -offsetDiff.x,
          };
          break;

        case OverlayMenuTypes.ROW:
        case OverlayMenuTypes.TOP_SETTINGS:
          menuTypeOffsets = {
            top: -offsetDiff.y,
          };
          break;

        case OverlayMenuTypes.SETTINGS:
          menuTypeOffsets = {
            top: -offsetDiff.y,
            left: offsetDiff.x,
          };

          break;
      }

      let newRect = this.applyRectOffset(current, menuTypeOffsets);

      return {
        rect: newRect,
        offset: menuTypeOffsets,
      };
    },

    applyRectOffset(rect, offs) {
      let newRect = { ...rect };
      let directionsMap = {
        top: 'bottom',
        bottom: 'top',
        left: 'right',
        right: 'left',
      };
      _.each(offs, (value, name) => {
        let revDirection = directionsMap[name];
        newRect[name] = newRect[name] + value;
        newRect[revDirection] = newRect[revDirection] + value;
      });

      newRect.width = newRect.right - newRect.left;
      newRect.height = newRect.bottom - newRect.top;
      return newRect;
    },

    getOverlapXY(rect1, rect2) {
      let width = rect1.right - rect1.left;
      let height = rect1.bottom - rect1.top;

      let overlap = {
        x: Math.max(
          0,
          Math.min(rect1.right, rect2.right) - Math.max(rect1.left, rect2.left),
        ),
        y: Math.max(
          0,
          Math.min(rect1.bottom, rect2.bottom) - Math.max(rect1.top, rect2.top),
        ),
      };
      return {
        ...overlap,
        diffX: width - overlap.x,
        diffY: height - overlap.y,
      };
    },

    renderOverlay(overlayData, popperName = '', parent = null, index = 0) {
      try {
        let { zIndex, id } = overlayData;

        popperName = popperName ? popperName : id;

        this.updateOutline(overlayData);

        let overlay = this.updateOverlayNode(overlayData);
        if (!overlay) {
          return;
        }

        jQuery(overlay).css({
          'z-index': zIndex,
        });

        let popper = this.poppers[popperName];
        let self = this;
        if (!popper) {
          const reference = {
            overlayData,
            getBoundingClientRect() {
              let rect = self.boundingClientRect(this.overlayData);
              let overlayRect = this.overlayData.finalRect;
              if (overlayRect) {
                return self.applyRectOffset(rect, overlayRect.offset);
              }
              return rect;
            },
            clientWidth: 0,
            clientHeight: 0,
          };
          popper = new Popper(reference, overlay, {
            onCreate: () => {},
            ...PopperDefaults,
          });

          this.poppers[popperName] = popper;
        } else {
          popper.reference.overlayData = overlayData;
        }

        this.currentPoppers.push(popper);
      } catch (e) {
        console.error('eror in renderOverlay', e);
      }
    },

    getMenuType(menuClass) {
      let type = _.get(MenuTypesByClass, menuClass, menuClass);
      return type;
    },

    renderOverlays(overlays) {
      this.cleanOverlays();
      this.disablePoppers();
      this.ensureOverlays(overlays);

      this.currentPoppers = [];

      let sameOverlays = {};
      let index = 0;
      let parent = false;

      _.each(overlays, (overlayData, index) => {
        let type = this.getMenuType(overlayData.menuClass);
        if (!sameOverlays[type]) {
          sameOverlays[type] = [];
        }

        if (index === 0 && _.get(overlayData, 'flags.isSelected', false)) {
          return;
        }

        overlayData.rect = this.boundingClientRect(overlayData, type);
        sameOverlays[type].push(overlayData);
      });

      _.each(sameOverlays, (overlays, type) => {
        let prevRects = [null];
        _.eachRight(overlays, (overlayData, index) => {
          let newRect = {
            rect: overlayData.rect,
          };

          _.each(prevRects, prevRect => {
            newRect = this.computeOverlapOffset(newRect.rect, prevRect, type);
          });

          prevRects.push(newRect.rect);

          overlayData.finalRect = newRect;
        });
      });

      _.each(overlays, overlayData => {
        this.renderOverlay(overlayData, false, parent, index);
        parent = overlayData;
        index++;
      });

      _.each(this.currentPoppers, (popper, index) => {
        popper.enableEventListeners();
        popper.scheduleUpdate();
      });
    },

    updateOutlines(overlays) {
      _.each(overlays, overlayData => {
        this.updateOutline(overlayData);
      });
    },

    cloneRect(rect) {
      let { width, height, top, bottom, left, right, x, y } = rect;
      return { width, height, top, bottom, left, right, x, y };
    },

    intersectRect(r1, r2) {
      return !(
        r2.left > r1.right ||
        r2.right < r1.left ||
        r2.top > r1.bottom ||
        r2.bottom < r1.top
      );
    },
    getOverlayRect(id) {
      let key = 'overlayRect#' + id;
      let rect = this.getCache(key);
      if (!rect) {
        let overlayRect = this.getOverlayDomNodeRect({ id });
        if (overlayRect) {
          if (overlayRect && overlayRect.width > 0 && overlayRect.height > 0) {
            this.setCache(key, this.cloneRect(overlayRect));
          }
        }
        return overlayRect;
      }
      return this.cloneRect(rect);
    },

    boundingClientRect(overlay) {
      let { model, selector, id, flags, menuClass } = overlay;
      let els = document.querySelectorAll(selector);
      if (!els) {
        return this.cloneRect({});
      }

      let overlayRect = this.getOverlayRect(id);
      let rect = {};

      let element;
      _.each(els, el => {
        rect = el.getBoundingClientRect();
        element = el;
        if (rect.width > 0) {
          return false;
        }
      });

      let newR = this.cloneRect(rect);

      let overlayVue = this.getOverlayMenuVue(overlay);
      if (overlayVue) {
        let overlayDomNode = this.overlaysHolder.querySelector('#' + id);
        overlayVue.applyOffsets(newR, { overlayRect, overlayDomNode });
      }

      if (newR.bottom < 0) {
        return false;
      }

      if (element) {
        let style = window.getComputedStyle(element);
        let marginTop = parseFloat(style['margin-top']);
        if (marginTop < 0) {
          newR.top -= marginTop;
          newR.y -= marginTop;
        }

        if (flags.isSectionType) {
          if (!flags.showOnLeft) {
            newR.left = newR.right - overlayRect.width - 10;
            newR.x = newR.left;
          } else {
            newR.left -= overlayRect.width + 10;
            newR.x = newR.left;
          }

          if (
            element.previousElementSibling &&
            element.previousElementSibling.hasAttribute('v-previewid')
          ) {
            let prevSection = element.previousElementSibling.getBoundingClientRect();
            if (prevSection.bottom > newR.top + 50) {
              newR.top += prevSection.height;
            }
          }
          newR.top += overlayRect.height + 10;
        }
      }
      newR.y = newR.top;


      return newR;
    },
  },
};

export { OverlaysMixin };
