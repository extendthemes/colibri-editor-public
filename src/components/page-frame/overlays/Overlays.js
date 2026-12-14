import _ from '@/common/utils/lodash';
import Popper from 'popper.js';
import { getNodeSetting } from '@/common/node-structure/structure';
import { PRO_MORE_OPTIONS_LABEL } from '@/common/utils';
import { ProLinkMixin } from '@/common/mixins/pro-link';
let menuTemplate = `
<div class="h-ui-overlays-dropdown-menu el-menu--horizontal h-icon-el-submenu">
  <ul class="el-menu el-menu--popup el-menu--popup-bottom-start">
  </ul>
</div>
`;

class Overlay {
  constructor(settings) {}
}

class OverlayDropdown {
  static holderId = 'h-ui-dropdown-holder';
  static instances = {};
  constructor(settings) {
    this.settings = settings;
    let { id, $button, modelName } = settings;
    this.modelName = modelName;
    this.$button = $button;
    this.id = id;
    this.popper = null;
    this.$menu = null;

    this.hideTimeout = null;
    this.autoCloseTimeout = null;
    this.delayedOpenTimeout = null;

    this._referenceRect = null;

    this.updateSettings(settings);

    this.createMenu();
    this.addEventListeners();

    OverlayDropdown.instances[this.id] = this;
  }

  get shouldShowMenu() {
    return getNodeSetting(this.modelName, 'showMenu', () => {return true});
  }
  get items() {
    return getNodeSetting(this.modelName, 'menuItems', []);
  }

  get mainItems() {
    return getNodeSetting(this.modelName, 'mainItems', []);
  }

  get domId() {
    return 'h-ui-dropdown-' + this.id;
  }

  updateSettings(settings) {
    let { selector, onHover, getVNode } = settings;
    this.getVNode = getVNode;
    this.overlaySelector = selector;
    this.onHover = onHover;
  }

  static destroy() {
    _.each(OverlayDropdown.instances, (dropdown) => {
      dropdown.destroy();
    })
  }

  static getInstance(id) {
    return _.get(OverlayDropdown.instances, id, null);
  }

  get vNode() {
    return this.getVNode(this.overlaySelector);
  }

  get mainAction() {
    return _.get(_.find(this.mainItems, { id: 'edit' }), 'action');
  }

  get holder() {
    this.$holder = jQuery('#' + OverlayDropdown.holderId);
    if (!this.$holder.length) {
      this.$holder = jQuery(`<div id="${OverlayDropdown.holderId}"></div>`);
      jQuery(document.body).append(this.$holder);
    }
    return this.$holder;
  }

  hideMenu(force) {
    this.popper.disableEventListeners();
    if (force) {
      this.$menu.stop(true, true).hide();
    } else {
      this.$menu.fadeOut();
    }
  }

  clearAutoHide() {
    window.clearTimeout(this.autoCloseTimeout);
  }

  showMenu(rect = null) {
    this.clearAutoHide();
    this.referenceRect = rect;
    this.$menu.fadeIn();
    if (this._referenceRect) {
      this.autoCloseTimeout = _.delay(() => {
        this.hideMenu();
      }, 2000);
    }
    this.updatePopper();
  }

  updatePopper() {
    this.popper.enableEventListeners();
    this.popper.scheduleUpdate();
  }

  removeEventListeners() {
    this.$button.off();
    this.$menu.off();
  }

  addEventListeners() {
    this.$button.click(() => {
      this.mainAction(this.vNode);
    });

    this.$button.hover(
      event => {
        if (!this.$menu) {
          this.createMenu();
        } else {
          this.updateMenu();
        }
        this.clearTimeout();
        this.delayedOpenTimeout = _.delay(() => {
          this.showMenu();
        }, 400);
        this.onHover(event, this.vNode);
      },
      () => {
        this.clearTimeout();
        this.clearDelayedOpenTimeout();
        let timeout = _.delay(() => {
          this.hideMenu();
        }, 100);
        this.hideTimeout = timeout;
      },
    );
  }

  clearTimeout() {
    window.clearTimeout(this.hideTimeout);
  }

  clearDelayedOpenTimeout() {
    window.clearTimeout(this.delayedOpenTimeout);
  }

  getLabelValue(label) {
    if (typeof label === 'function') {
      return label(this.vNode);
    }

    return label;
  }

  shouldShowItem(item) {
    if (_.get(item, 'pro')) {
      return false;
    }
    return this.showFunctionAllows(item);
  }

  showFunctionAllows(item) {
    let showFunction = _.get(item, 'show');
    if (typeof showFunction === 'function') {
      return showFunction(this.vNode);
    }

    return true;
  }

  itemHasSubMenu(item) {
    return !!_.get(item, 'submenu');
  }

  getMenuItemClass(item) {
    let classes = ['el-menu-item'];
    if (item.divided) {
      classes.push('el-menu-item__divided');
    }
    if (item.pro) {
      classes.push('colibri-pro-item');
      classes.push('element-card');
    }
    if (this.itemHasSubMenu(item)) {
      classes.push('el-menu-submenu');
    }
    if (this.itemIsDisabled(item)) {
      classes.push('is-disabled');
    }
    return classes;
  }
  itemIsDisabled(item) {
    if (typeof item.disabled === 'function') {
      return item.disabled(this.vNode);
    }
    return !!item.disabled;
  }

  renderMenuItems() {
    let $menu = this.$menu.find('.el-menu');
    if (!this.shouldShowMenu({vNode : this.vNode})) {
      $menu.empty();
      return;
    }
    let $items = this._renderMenuItems(this.items);
    $menu.empty();
    $menu.append($items.children());
  }

  renderProMoreOptionsItem() {
    let $item = jQuery('<li class="el-menu-item colibri-pro-more-options-menu-item"></li>');
    let $label = jQuery('<span style="color: #1989fa; font-weight: 500;"></span>');
    $label.text(PRO_MORE_OPTIONS_LABEL);
    $item.append($label);
    $item.click(() => {
      let url = _.get(top, '_extendBuilderWPData.upgrade_url', '');
      if (url) {
        url = ProLinkMixin.methods.decorateProLink.call(
          { usource: 'context-menu/more-options', ucontent: '' },
          url,
        );
        window.open(url, '_blank');
      }
      this.hideMenu(true);
    });
    return $item;
  }

  _renderMenuItems(items) {
    if (_.isArray(items)) {
      let $subItems = jQuery(
        '<ul class="el-menu--popup el-menu--popup-submenu"></ul>',
      );
      let hasHiddenProItems = false;
      _.each(items, subItem => {
        if (
          !_.isArray(subItem) &&
          _.get(subItem, 'pro') &&
          this.showFunctionAllows(subItem)
        ) {
          hasHiddenProItems = true;
        }
        let $subItem = this._renderMenuItems(subItem);
        if ($subItem) {
          $subItems.append($subItem);
        }
      });
      if (hasHiddenProItems) {
        $subItems.append(this.renderProMoreOptionsItem());
      }
      return $subItems;
    }

    let item = items;

    if (this.shouldShowItem(item)) {
      let $item = jQuery(`<li></li>`);
      $item.attr('class', this.getMenuItemClass(item).join(' '));
      if (item.divided) {
        $item.attr('divided', true);
      }

      let proSpan = '';

      if (item.pro) {
        proSpan = `<div class="colibri-pro-item__badge">PRO</div>`;
      }

      $item.html(`<span> ${this.getLabelValue(item.label)}</span>${proSpan}`);
      if (this.itemHasSubMenu(item)) {
        let $submenu = this._renderMenuItems(item.submenu);
        $item.append($submenu);
      }

      $item.click(event => {
        item.action(this.vNode);
        this.hideMenu(true);
      });
      return $item;
    }
    return null;
  }

  set referenceRect(value) {
    this._referenceRect = value;
  }

  get referenceRect() {
    if (this._referenceRect) {
      return this._referenceRect;
    }
    return this.$button[0].getBoundingClientRect();
  }

  get popperReference() {
    return {
      getBoundingClientRect: () => {
        return this.referenceRect;
      },
      clientWidth: 0,
      clientHeight: 0,
    };
  }

  createPopper() {
    this.popper = new Popper(this.popperReference, this.$menu, {
      placement: 'bottom-start',
    });
  }

  updateMenu() {
    this.renderMenuItems();
  }

  createMenu() {
    let $menu = jQuery(menuTemplate);
    $menu.addClass(this.domId);
    this.holder.append($menu);
    this.$menu = $menu;
    this.createPopper();
    this.hideMenu(true);

    this.$menu.hover(
      event => {
        this.clearTimeout();
        this.clearAutoHide();
      },
      () => {
        this.hideMenu();
      },
    );

    this.renderMenuItems();
  }

  destroy() {
    this.removeEventListeners();
    this.vNode = null;

    this.$menu.empty();
    this.$menu = null;

    this.popper.destroy();
  }
}

export { OverlayDropdown };
