import { getCombinedPaths } from '@/common/mixins/communications/communication-helpers';
import _ from '@/common/utils/lodash';

export default {
  data() {
    return {
      basePath: '',
    };
  },
  computed: {
    mediasById() {
      return this.$store.getters['mediasById'];
    },
    globalData() {
      return this.$store.getters[`site/THEME_GLOBAL`];
    },
    globalDataWithMedia() {
      return this.getThemeDataWithMediaDefaults();
    },
    selectedMedia() {
      return this.$store.getters['ui/selectedMedia'];
    },
    defaultSettings() {
      return {
        media: this.selectedMedia,
      };
    },
  },
  methods: {
    getThemeDataWithMediaDefaults() {
      let data = _.cloneDeep(this.globalData);
      _.each(data, (propertyValue, propertyKey) => {
        let propPaths = ['style', 'props'];
        propPaths.forEach(propPath => {
          let propData = _.get(propertyValue, propPath);
          if (propData !== undefined) {
            this.addMediaDefaultsToData(propData);
          }
        });
      });
      return data;
    },
    addMediaDefaultsToData(data) {
      _.each(data, (desktopValue, propertyKey) => {
        if (propertyKey === 'descendants') {
          _.each(desktopValue, (styledComponent, styledComponentKey) => {
            this.addMediaDefaultsToData(styledComponent);
          });
          return;
        }
        _.each(this.mediasById, (media, mediaId) => {
          if (mediaId !== 'desktop') {
            let mediaPath = ['media', mediaId, propertyKey];
            let mediaValue = _.get(data, mediaPath);
            if (typeof mediaValue === 'object') {
              mediaValue = _.merge({}, desktopValue, mediaValue);
            } else {
              mediaValue = mediaValue !== undefined ? mediaValue : desktopValue;
            }

            _.set(data, mediaPath, mediaValue);
          }
        });
      });
      return data;
    },
    getStyle(path, defaultValue, options) {
      return _.get(
        this.globalDataWithMedia,
        this.getStylePath(path, options),
        defaultValue,
      );
    },
    getProp(path, defaultValue, options) {
      return _.get(
        this.globalDataWithMedia,
        this.getPropPath(path, options),
        defaultValue,
      );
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

    getPropPath(path, options = {}) {
      return getCombinedPaths(
        this.basePath,
        this.getRootPropertyPath('props', this.mergeDefaultOptions(options)),
        path,
      );
    },
    getStylePath(path, options = {}) {
      return getCombinedPaths(
        this.basePath,
        this.getRootPropertyPath('style', this.mergeDefaultOptions(options)),
        path,
      );
    },
    mergeDefaultOptions(options) {
      return _.merge({}, this.defaultSettings, options);
    },
    setStyleFromChild(relPath, $event = {}, options) {
      const { path, value } = $event;
      const combinedPath = getCombinedPaths(relPath, path);
      let combinedOptions = this.getCombinedOptions(options, $event.options);
      this.setStyle(combinedPath, value, combinedOptions);
    },
    setStyle(path, value, options = {}) {
      this.setPathValue(this.getStylePath(path, options), value, options);
    },
    setProp(path, value, options = {}) {
      let mergedOptions = _.merge(options, {
        media: 'desktop',
      });
      this.setPathValue(this.getPropPath(path, mergedOptions), value, mergedOptions);
    },
    setPropFromChild(relPath, $event = {}, options) {
      const { path, value } = $event;
      const combinedPath = getCombinedPaths(relPath, path);
      let combinedOptions = this.getCombinedOptions(options, $event.options);
      this.setProp(combinedPath, value, combinedOptions);
    },
    setPathValue(path, value, options) {
      let unset = _.get(options, 'unset', false);
      let mergeData = _.get(options, 'mergeData', true);
      let arg = {};

      if (unset) {
        arg.unset = [path];
      }
      if (mergeData) {
        let obj = {};
        _.set(obj, path, value);
        arg.changes = obj;
      } else {
        arg.path = path;
        arg.value = value;
      }
      this.$store.dispatch('site/SET_THEME_GLOBAL', arg);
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
  },
};
