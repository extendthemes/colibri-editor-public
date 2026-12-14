let VueHandlePartialRefresh = {
  data() {
    return {
      partialsSettings: [],
    };
  },

  mounted() {
    if (this.isPreview) {
      return;
    }
    this.partialsSettings.forEach(setting_id => {
      let setting = top.CP_Customizer.wpApi(setting_id);

      if (!setting) {
        window.wp.customize.bind('colibri-editor-shortcode-ready', () => {
          this.$nextTick(() => {
            try {
              let setting = top.CP_Customizer.wpApi(setting_id);
              setting.transport = 'postMessage';
            } catch (e) {}
          });
        });
      } else {
        setting.transport = 'postMessage';
      }
    });

    top.CP_Customizer.hooks.addFilter(
      'colibri-is-handled-partial-refresh',
      (value, setting_id) => {
        value = value || this.partialsSettings.indexOf(setting_id) !== -1;
        return value;
      },
    );

    top.CP_Customizer.hooks.addAction(
      'colibri-handle-partial-refresh',
      (setting_id, placement) => {
        if (_.isFunction(this.renderCustomizerPartial)) {
          this.renderCustomizerPartial(setting_id, placement);
        }
      },
    );
  },
};

export default VueHandlePartialRefresh;
