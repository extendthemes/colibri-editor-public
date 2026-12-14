import _ from '@/common/utils/lodash';
import Vue from 'vue';

import { getNodeSettings } from '@/common/node-structure/settings';
import { getCombinedPaths } from '@/common/mixins/communications/communication-helpers';
import {
  getDefaultStyledComponent,
  getNodeMeta,
  getStyledComponentData,
  structure,
} from '@/common/node-structure/structure';

let DataModifiersMethods = {
  methods: {
    rootPaths() {
      return {
        props: 'props',
        style: 'style',
      };
    },
    nodeSettings(options) {
      let nodeId = _.get(options, 'nodeId', this.defaultPathNode);
      let node = this.getNodeById(nodeId);
      let settings = getNodeSettings(node);
      return settings;
    },

    setPathValue(path, value, options) {
      let node = _.get(options, 'node', false);
      let nodeId = _.get(options, 'nodeId', this.defaultPathNode);
      if (node) {
        nodeId = node.id;
      }
      let unset = _.get(options, 'unset', false);
      let mergeData = _.get(options, 'mergeData', true);
      let style = _.get(options, 'style', false);
      let local = _.get(options, 'local', false);
      let invalidateParents = _.get(options, 'invalidateParents', true);

      let obj = {};

      let arg = {
        id: nodeId,
        mergeData,
        local,
        style,
        invalidateParents,
      };

      if (mergeData) {
        _.set(obj, path, value);
        arg.changes = obj;
      } else {
        arg.path = path;
        arg.value = value;
      }

      if (unset) {
        arg.unset = [path];
      }

      this.$store.dispatch('page/UPDATE_NODE', arg);
    },

    getPathValue(path, options, defaultValue) {
      let node = _.get(options, 'node', false);

      if (!node) {
        let nodeId = _.get(options, 'nodeId', this.defaultPathNode);
        node = this.getNodeById(nodeId);
      }

      let fromRoot = _.get(options, 'fromRoot', false);
      let source = fromRoot ? node : getNodeMeta(node);
      let value = _.get(node, 'meta.modified')
        ? _.get(source, path, defaultValue)
        : defaultValue;
      return _.cloneDeep(value);
    },

    setStyle(relPath, value, options = {}) {
      let absPath = this.getStyleRoot(options) + (relPath ? '.' + relPath : '');
      this.setPathValue(absPath, value, { ...options, style: true });
    },

    setLocalStyle(relPath, value, options = {}) {
      this.setStyle(relPath, value, { ...options, local: true });
    },

    unsetLocalStyle(options) {
      let nodeId = _.get(options, 'nodeId', this.defaultPathNode);
      this.$store.dispatch('page/UPDATE_NODE', {
        path: 'style',
        value: {},
        local: true,
        id: nodeId,
        mergeData: false,
      });
    },

    unsetStyle(options) {
      let nodeId = _.get(options, 'nodeId', this.defaultPathNode);
      this.$store.dispatch('page/UPDATE_NODE', {
        path: 'style',
        value: {},
        id: nodeId,
        mergeData: false,
      });
    },

    setLocalProp(relPath, value, options = {}) {
      let defaultOptions = {
        media: 'desktop',
        local: true,
      };
      let mergedOptions = _.merge({}, defaultOptions, options);

      this.setProp(relPath, value, mergedOptions);
    },

    getLocalProp(relPath, defaultValue, options = {}) {
      let defaultOptions = {
        media: 'desktop',
        local: true,
      };
      let mergedOptions = _.merge({}, defaultOptions, options);
      return this.getProp(relPath, defaultValue, mergedOptions);
    },
    setLocalPropInMedia(relPath, value, options = {}) {
      let defaultOptions = {
        local: true,
      };
      let mergedOptions = _.merge({}, defaultOptions, options);
      this.setPropInMedia(relPath, value, mergedOptions);
    },

    getLocalPropInMedia(relPath, defaultValue, options) {
      let defaultOptions = {
        local: true,
      };
      let mergedOptions = _.merge({}, defaultOptions, options);
      return this.getPropInMedia(relPath, defaultValue, mergedOptions);
    },
    getLocalStyle(relPath, defaultValue, options) {
      return this.getStyle(relPath, defaultValue, { ...options, local: true });
    },

    getStyle(relPath, defaultValue, options) {
      let style = this.getPathValue(
        this.getStyleRoot(options, true) + (relPath ? '.' + relPath : ''),
        options,
        defaultValue,
      );

      return style;
    },

    getStyleByMedia(relPath, defaultValue, options) {
      let byMedia = {};

      _.each(this.mediasById, (media, id) => {
        byMedia[id] = this.getStyle(
          relPath,
          defaultValue,
          _.merge({}, options, {
            media: id,
          }),
        );
      });

      return byMedia;
    },

    getCombinedOptions(parentOptions, childOptions) {
      let combinedOptions = null;
      if (typeof childOptions === 'object') {
        if (typeof parentOptions === 'object') {
          combinedOptions = {
            ...parentOptions,
            ...childOptions,
          };
        } else {
          combinedOptions = childOptions;
        }
      } else {
        return (combinedOptions = parentOptions);
      }

      return combinedOptions;
    },

    setStyleFromChild(relPath, childData, options = {}) {
      let path = getCombinedPaths(relPath, childData.path);
      let combinedOptions = this.getCombinedOptions(options, childData.options);
      this.setStyle(path, childData.value, combinedOptions);
    },
    setLocalStyleFromChild(relPath, childData, options = {}) {
      this.setStyleFromChild(relPath, childData, { ...options, local: true });
    },
    setPropInMediaFromChild(relPath, childData, options = {}) {
      let path = getCombinedPaths(relPath, childData.path);
      let combinedOptions = this.getCombinedOptions(options, childData.options);
      this.setPropInMedia(path, childData.value, combinedOptions);
    },

    setPropInMedia(relPath, value, options) {
      let absPath = this.getPropsRoot(options) + (relPath ? '.' + relPath : '');
      this.setPathValue(absPath, value, options);
    },

    getPropInMedia(relPath, defaultValue, options) {
      let absPath =
        this.getPropsRoot(options, true) + (relPath ? '.' + relPath : '');
      let value = this.getPathValue(absPath, options, defaultValue);
      return value;
    },

    getProp(relPath, defaultValue = null, options = {}) {
      let defaultOptions = {
        media: 'desktop',
      };
      let mergedOptions = _.merge({}, defaultOptions, options);
      return this.getPropInMedia(relPath, defaultValue, mergedOptions);
    },

    setProp(relPath, value = null, options = {}) {
      let defaultOptions = {
        media: 'desktop',
      };
      let mergedOptions = _.merge({}, defaultOptions, options);
      this.setPropInMedia(relPath, value, mergedOptions);
    },

    setPropFromChild(relPath, value, options = {}) {
      let defaultOptions = {
        media: 'desktop',
      };
      let mergedOptions = _.merge({}, defaultOptions, options);
      this.setPropInMediaFromChild(relPath, value, mergedOptions);
    },
    setLocalPropFromChild(relPath, value, options = {}) {
      let defaultOptions = {
        media: 'desktop',
        local: true,
      };
      let mergedOptions = _.merge({}, defaultOptions, options);
      this.setPropInMediaFromChild(relPath, value, mergedOptions);
    },
    setSessionProp(path, value, options) {
      let defaultOptions = {
        nodeId: this.defaultPathNode,
      };
      let mergedOptions = _.merge({}, defaultOptions, options);

      let changes = {};
      _.set(changes, path, value);
      let data = {
        id: mergedOptions.nodeId,
        changes,
      };
      this.$store.dispatch('ui/updateCommunicationByNode', data);
    },
    getSessionProp(path, defaultValue, options) {
      let defaultOptions = {
        nodeId: this.defaultPathNode,
      };
      let mergedOptions = _.merge({}, defaultOptions, options);
      let nodeId = _.get(mergedOptions, 'nodeId');
      let communicationByNode = this.$store.getters['ui/communicationByNode'];
      let nodeCommunications = _.get(communicationByNode, `[${nodeId}]`, {});

      let result = _.get(nodeCommunications, path, defaultValue);

      return result;
    },

    getPropByMedia(relPath, defaultValue, options) {
      let byMedia = {};

      _.each(this.mediasById, (media, id) => {
        byMedia[id] = this.getProp(
          relPath,
          defaultValue,
          _.merge({}, options, {
            media: id,
          }),
        );
      });

      return byMedia;
    },
    getLocalPropByMedia(relPath, defaultValue, options = {}) {
      return this.getPropByMedia(relPath, defaultValue, {
        ...options,
        local: true,
      });
    },

    getNodeById(nodeId) {
      if (_.isUndefined(nodeId)) {
        return null;
      }

      if (this.hModel && this.hModel.id == nodeId) {
        return this.hModel;
      }

      if (this.parentModelObj && this.parentModelObj.id == nodeId) {
        return this.parentModelObj;
      }

      return _.get(this.$store.getters['page/allNodesById'], nodeId);
    },

    getRootPropertyPath(root, { ancestor, media, state, styledComponent }) {
      let paths = [].concat(root);

      if (ancestor) {
        paths.push('ancestor.' + ancestor);
      }

      if (styledComponent) {
        paths.push('descendants.' + styledComponent);
      }

      if (state) {
        paths.push('states.' + state);
      }

      if (media && media != 'desktop') {
        paths.push('media.' + media);
      }

      return paths.join('.');
    },

    getPath(
      type,
      isRead,
      { ancestor, media, state, styledComponent, local, fromRoot = false },
    ) {
      let root = [];

      if (isRead && !fromRoot) {
        root = [this.propsRoot()];
      }

      root.push(this.rootPaths()[type]);

      if (isRead && !fromRoot) {
        root.push(local ? 'local' : 'shared');
      }

      return this.getRootPropertyPath(root, {
        ancestor,
        media,
        state,
        styledComponent,
        local,
      });
    },

    propsRoot() {
      return 'meta.merge';
    },

    getSetting(path, defaultValue) {
      return _.get(this.settings, path, defaultValue);
    },

    mergeDefaultOptions(options) {
      let merged = _.defaultsDeep({}, options, {
        ...this.defaultSettings,
        ancestor: this.ancestor,
        local: false,
        fromRoot: false,
      });
      return merged;
    },

    getStyleRoot(options, isRead = false) {
      return this.getPath('style', isRead, this.mergeDefaultOptions(options));
    },

    getPropsRoot(options, isRead = false) {
      return this.getPath(
        'props',
        isRead,
        _.defaultsDeep({}, options, {
          media: this.selectedMedia,
        }),
      );
    },

    isDefaultMedia(media) {
      return !this.mediasById[media].query;
    },

    getSiteGlobal(path, defaultValue = false) {
      return _.get(
        this.$store.getters[`site/THEME_GLOBAL`],
        path,
        defaultValue,
      );
    },

    setSiteGlobal(path, value) {
      let obj = {};
      let arg = {};
      _.set(obj, path, value);
      arg.changes = obj;
      this.$store.dispatch(`site/SET_THEME_GLOBAL`, arg);
    },
  },
};
let DataModifiers = {
  ...DataModifiersMethods,

  computed: {
    defaultSettings() {
      return {
        styledComponent: this.styledComponent,
        media: this.selectedMedia,
        state: this.state,
      };
    },
    styledComponentTag() {
      return getStyledComponentData({
        node: this.model,
        path: 'tag',
        defaultValue: '',
        styledComponent: this.styledComponent,
      });
    },
    defaultStyledComponent() {
      return getDefaultStyledComponent(this.model);
    },
    mediasById() {
      let mediasById = this.$store.getters['mediasById'];
      return mediasById;
    },

    defaultMediaIsSelected() {
      return this.isDefaultMedia(this.selectedMedia);
    },

    styledComponent: {
      set(value) {
        this.$store.dispatch('ui/setStyledComponentForComponent', {
          id: this.defaultPathNode,
          style: value,
        });
      },

      get() {
        let selectedStyles = this.$store.getters['ui/selectedStyles'];

        let defaultValue = this.defaultStyledComponent;

        let style = _.get(selectedStyles, this.defaultPathNode, defaultValue);
        return style;
      },
    },

    mainMediaIsSelected() {
      return this.defaultMediaIsSelected;
    },
    settings() {
      return this.nodeSettings({
        nodeId: this.defaultPathNode,
      });
    },

    styledComponents() {
      let styledComponents = this.nodeSettings({
        nodeId: this.defaultPathNode,
      })['styledComponents'];

      return styledComponents;
    },
    containerStyledComponent() {
      console.log('container styled component');
      let containerStyledComponent = this.styledComponents.find(
        styledComponent => styledComponent.container,
      );
      if (containerStyledComponent) {
        return _.get(containerStyledComponent, 'value');
      } else {
        return this.defaultStyledComponent;
      }
    },
    styledComponentsById() {
      return _.keyBy(this.styledComponents, 'value');
    },

    state: {
      set(value) {
        this.$store.dispatch('ui/setStateForComponent', {
          id: this.defaultPathNode,
          state: value,
        });
      },

      get() {
        let states = this.$store.getters['ui/selectedStates'];
        let state = _.get(states, this.defaultPathNode, '');
        return state;
      },
    },

    selectedMedia() {
      let media = this.$store.getters['ui/selectedMedia'];
      return media;
    },

    defaultPathNode() {
      return this.$store.getters['page/selectedNode'];
    },
  },
};


export default DataModifiers;
export { DataModifiersMethods };
