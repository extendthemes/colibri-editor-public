import _ from 'lodash';

let pluginsData = null;
let queued = {};
let isProcessingOtherPlugin = except => {
  const keys = Object.keys(pluginsData || {});

  for (let i = 0; i < keys.length; i++) {
    if (
      except !== keys[i] &&
      _.get(pluginsData, `${keys[i]}.status`) === 'processing'
    ) {
      return true;
    }
  }

  return false;
};

let isProcessing = slug => {
  return _.get(pluginsData, `${slug}.status`) === 'processing';
};

export default {
  data() {
    return {
      pluginsData: {},
    };
  },
  created() {
    this.initPluginData();
  },

  computed: {},

  methods: {
    initPluginData() {
      if (!pluginsData) {
        pluginsData = this.$wp.data('wpmu_plugin_data', {});
      }
      this.pluginsData = pluginsData;
    },

    getPluginButtonText(slug, name) {
      const status = _.get(this.pluginsData, `${slug}.status`, 'not-installed');
      let action = 'Install';
      if (status === 'installed') {
        action = 'Activate';
      }

      return `${action} ${name} Plugin`;
    },

    getPluginPageURL(slug) {
      return _.get(this.pluginsData, `${slug}.page`, '');
    },

    installAndActivate(slug) {
      const status = _.get(this.pluginsData, `${slug}.status`, 'not-installed');

      if (isProcessingOtherPlugin(slug)) {
        this.updatePluginStatus(slug, 'processing');
        queued[slug] = queued[slug] ? queued[slug] : status;
        setTimeout(() => {
          this.installAndActivate(slug);
        }, 2000);

        return;
      }

      this.updatePluginStatus(slug, 'processing');
      if (status === 'not-installed' || queued[slug] === 'not-installed') {

        queued[slug] = null;
        this.installPlugin(slug)
          .then(slug => {
            this.activatePlugin(slug);
          })

          .catch(() => {
            this.$emit('installError');
            this.updatePluginStatus(slug, status);
          });
      } else {
        this.activatePlugin(slug);
      }
    },

    installPlugin(slug) {
      const pluginSlug = _.get(this.pluginsData, `${slug}.slug`, '');
      const status = _.get(this.pluginsData, `${slug}.status`, 'not-installed');

      if (!pluginSlug) {
        return new Promise(function(resolve, reject) {
          reject();
        });
      }
      this.updatePluginStatus(slug, 'processing');
      return new Promise((resolve, reject) => {
        wp.ajax
          .post('colibriwp_install_plugin', {
            slug: pluginSlug,
            _: Date.now(),
            _wpnonce: this.$wp.data('colibri_plugin_install_activate_nonce'),
          })
          .then(() => {
            this.updatePluginStatus(slug, 'installed');
            resolve(slug);
          })
          .fail(() => {
            this.$emit('activateError');
            this.updatePluginStatus(slug, status);
            reject();
          });
      });
    },

    activatePlugin(slug) {
      const pluginSlug = _.get(this.pluginsData, `${slug}.slug`, '');
      const status = _.get(this.pluginsData, `${slug}.status`, 'not-installed');

      if (!pluginSlug) {
        return new Promise(function(resolve, reject) {
          reject();
        });
      }

      this.updatePluginStatus(slug, 'processing');
      wp.ajax
        .post('colibriwp_activate_plugin', {
          slug: pluginSlug,
          _: Date.now(),
          _wpnonce: this.$wp.data('colibri_plugin_install_activate_nonce'),
        })
        .then(() => {
          this.updatePluginStatus(slug, 'active');
        })
        .fail(() => {
          this.$emit('activateError');
          this.updatePluginStatus(slug, status);
        });
    },

    isPluginActive(slug) {
      return (
        _.get(this.pluginsData, `${slug}.status`, 'not-installed') === 'active'
      );
    },

    isSuppressed(slug) {
      return _.get(this.pluginsData, `${slug}.is_suppressed`, false);
    },

    isPluginProcessing(slug) {
      return (
        _.get(this.pluginsData, `${slug}.status`, 'not-installed') ===
        'processing'
      );
    },

    getPluginDescription(slug) {
      return _.get(this.pluginsData, `${slug}.description`, '');
    },

    updatePluginStatus(slug, status) {
      _.set(pluginsData, `${slug}.status`, status);
      this.pluginsData = pluginsData;
    },

    getOptionValue(slug, option, fallback = false) {
      return _.get(
        this.pluginsData,
        `${slug}.options.${option}.value`,
        fallback,
      );
    },

    getOptionDescription(slug, option) {
      return _.get(
        this.pluginsData,
        `${slug}.options.${option}.description`,
        '',
      );
    },

    setOptionValue(slug, option, value) {
      const currentValue = this.getOptionValue(slug, option);

      _.set(pluginsData, `${slug}.options.${option}.value`, value);
      this.pluginsData = pluginsData;

      const nonce = this.$wp.data('colibri_page_builder_wpmu_nonce');
      wp.ajax
        .post('colibri_page_builder_wpmu_setting', {
          slug,
          option,
          value,
          nonce,
        })
        .then(() => {})
        .fail(() => {
          _.set(pluginsData, `${slug}.options.${option}.value`, currentValue);
          this.pluginsData = pluginsData;
        });
    },
  },
};
