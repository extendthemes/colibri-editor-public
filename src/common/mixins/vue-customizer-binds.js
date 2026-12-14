import _ from '@/common/utils/lodash';

let VueCustomizerBinds = {
  data() {
    return {
      wpCustomizerPartialRefreshes: [],
      wpCustomizerSettings: [],
    };
  },
  mounted() {
    if (this.isPreview) {
      return;
    }
    this.$nextTick(() => {
      this.addWPCustomizerPartialRefreshesBinds();
      this.addWPCustomizerSettingsBinds();
    });
  },

  methods: {
    addWPCustomizerPartialRefreshesBinds() {
      window.wp.customize.selectiveRefresh.bind(
        'render-partials-response',
        response => {
          let keys = _.keys(response.setting_validities);
          let matches = _.filter(this.wpCustomizerPartialRefreshes, item => {
            if (_.isString(item.match)) {
              return keys.indexOf(item.match) !== -1;
            } else {
              if (_.isFunction(item.match)) {
                return item.match(window.wp.customize, keys);
              }
            }
          });

          _.each(matches, match => {
            if (_.isFunction(match.handle)) {
              match.handle();
            }
          });
        },
      );
    },
    addWPCustomizerSettingsBinds() {
      this.wpCustomizerSettings.forEach(item => {
        let setting = window.wp.customize(item.setting);

        if (setting) {
          setting.bind(item.handle);
        }
      });
    },
  },
};

export default VueCustomizerBinds;
