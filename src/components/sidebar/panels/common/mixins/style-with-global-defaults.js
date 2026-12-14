import _ from '@/common/utils/lodash';
import { getCombinedPaths } from '@/common/mixins/communications/communication-helpers';

let matchers = [
  {
    globalPath: 'transition',
    localPath: 'transition',
  },
  {
    globalPath: 'sectionSpacing',
    localPath: 'padding.top',
  },
  {
    globalPath: 'sectionSpacing',
    localPath: 'padding.bottom',
  },
  {
    globalPath: 'vSpace',
    localPath: 'margin.bottom',
  },
];

let mixin = {
  computed: {
    storeOptions() {
      return {};
    },
    themeGlobal() {
      return this.$store.getters['site/THEME_GLOBAL'];
    },
    mediasById() {
      return this.$store.getters['mediasById'];
    },
    mediasIdsWithoutDesktop() {
      let mediasIds = Object.keys(this.mediasById);
      return mediasIds.filter(media => media !== 'desktop');
    },
    selectedMedia() {
      return this.$store.getters['ui/selectedMedia'];
    },


    themeGlobalDataByMedia() {
      let globalWithMedia = {};
      _.each(this.themeGlobal, (settingValue, settingName) => {
        if (settingName === 'media') {
          return;
        }
        let desktopValue = settingValue;
        _.set(globalWithMedia, settingName, desktopValue);
        this.mediasIdsWithoutDesktop.forEach(media => {
          let mediaPath = `media.${media}.${settingName}`;
          let initialMediaValue = _.get(this.themeGlobal, mediaPath, {});
          let mergedMediaValue = _.merge({}, desktopValue, initialMediaValue);
          _.set(globalWithMedia, mediaPath, mergedMediaValue);
        });
      });
      return globalWithMedia;
    },

    styleDataWithGlobal() {
      let data = {};
      if (!this.getStyle) {
        return data;
      }
      matchers.forEach(element => {
        let path = getCombinedPaths(element.globalPath, element.localPath);
        let localStyleByMedia = this.getStyleByMedia(
          element.localPath,
          {},
          this.storeOptions,
        );
        _.each(this.mediasById, (mediaData, mediaId) => {
          let baseOptions = {
            media: mediaId,
          };
          let mergedOptions = _.merge({}, baseOptions, this.storeOptions);

          let globalData = this.getThemeGlobalData(
            element.globalPath,
            {},
            mergedOptions,
          );
          let localData = _.get(localStyleByMedia, mediaId, {});
          let mergedData = _.merge({}, globalData, localData);

          let relPath = this.getThemeGlobalPath(path, mergedOptions);
          _.set(data, relPath, mergedData);
        });
      });

      return data;
    },
  },
  methods: {
    getThemeGlobalData(path, defaultValue = {}, options) {
      let relPath = this.getThemeGlobalPath(path, options);
      return _.get(this.themeGlobalDataByMedia, relPath, defaultValue);
    },
    getThemeGlobalPath(path, options = {}) {
      let defaultOptions = {
        media: this.selectedMedia,
      };

      let mergedOptions = _.merge({}, defaultOptions, options);
      let paths = [];

      if (mergedOptions.media && mergedOptions.media !== 'desktop') {
        paths.push(`media.${mergedOptions.media}`);
      }

      paths.push(path);

      return paths.join('.');
    },
    getInheritedStyle(globalSetting, path, defaultValue, options) {
      let mergedPath = getCombinedPaths(globalSetting, path);
      let relPath = this.getThemeGlobalPath(mergedPath, options);
      return _.get(this.styleDataWithGlobal, relPath, defaultValue);
    },
  },
};

export default mixin;
