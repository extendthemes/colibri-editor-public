import { isMenuNotMobile } from '@/page-components/menu/index';
import _ from '@/common/utils/lodash';
import store from '@/store/index';
import { getCombinedPaths } from '@/common/mixins/communications/communication-helpers';

const navigationStoreOptions = {
  stickyOptions: {
    ancestor: 'sticky',
  },
  normalOptions: {
    ancestor: '',
  },
  normalSetOptions: {
    ancestor: '',
    mergeData: false,
  },
};
class OverlapHelper {
  constructor(vNode) {
    this.vNode = vNode;
    this.menuModel = this._getMenuModel();
    this.backupPath = 'backup.overlap';
    this.navigationStoreOptions = navigationStoreOptions;
  }
  handleOverlapOn() {
    this._restoreMenu();
    this._restoreNavigation();
  }
  handleOverlapOff() {
    this._updateMenu();
    this._updateNavigation();
  }
  _getMenuStyle() {
    const model = this.menuModel;
    if (!model) {
      return null;
    }
    let stylesById = store.getters['sheet/byId'];
    return stylesById[model.styleRef];
  }
  _getBackup(path, defaultValue) {
    const combinedPath = getCombinedPaths(this.backupPath, path);
    return this.vNode.getLocalProp(combinedPath, defaultValue);
  }
  _setBackup(path, value) {
    const combinedPath = getCombinedPaths(this.backupPath, path);
    this.vNode.setLocalProp(combinedPath, value, {
      mergeData: false,
    });
  }
  _updateMenu() {
    const menuStyle = this._getMenuStyle();
    if (menuStyle === null) {
      return;
    }
    const backup = _.cloneDeep(_.get(menuStyle, 'style'));
    this._setBackup('menu', backup);
    const stickyMenuStyle = _.get(menuStyle, 'style.ancestor.sticky');
    const data = {
      id: this.menuModel.id,
      changes: { style: stickyMenuStyle },
    };
    this.vNode.$store.dispatch('page/UPDATE_NODE', data);
  }
  _restoreMenu() {
    if (this.menuModel === null) {
      return;
    }
    const backup = this._getBackup('menu', {});
    const data = {
      mergeData: false,
      id: this.menuModel.id,
      value: backup,
      path: 'style',
    };
    this.vNode.$store.dispatch('page/UPDATE_NODE', data);
  }
  _updateNavigation() {
    const {
      normalOptions,
      stickyOptions,
      normalSetOptions,
    } = this.navigationStoreOptions;
    const backgroundSticky = this.vNode.getStyle(
      'background',
      {},
      stickyOptions,
    );
    const backgroundNormal = this.vNode.getStyle(
      'background',
      {},
      normalOptions,
    );
    this._setBackup('navigation.background', backgroundNormal);
    this.vNode.setStyle('background', backgroundSticky, normalSetOptions);
  }
  _restoreNavigation() {
    const { normalSetOptions } = this.navigationStoreOptions;
    const backupBackground = this._getBackup('navigation.background', {});
    this.vNode.setStyle('background', backupBackground, normalSetOptions);
  }
  _getMenuModel() {
    const menuModels = this._getMenuModelFromNavigation();
    return _.get(menuModels, '[0]', null);
  }
  _getMenuModelFromNavigation() {
    return this._getMenuModels(this.vNode.model);
  }
  _getMenuModels(model) {
    let menusIds = [];
    if (isMenuNotMobile(model)) {
      menusIds.push(model);
    }
    model.children.forEach(childModel => {
      menusIds = menusIds.concat(this._getMenuModels(childModel));
    });

    return menusIds;
  }
}

export default OverlapHelper;
