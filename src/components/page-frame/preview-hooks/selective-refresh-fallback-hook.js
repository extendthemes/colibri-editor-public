import _ from '@/common/utils/lodash';
import Vue from 'vue';

function settingsMatches(settings, match) {
  settings = _.isArray(settings) ? settings.join('|') : settings;

  if (_.isRegExp(match)) {
    return match.test(settings);
  } else {
    return settings.indexOf(match) !== -1;
  }
}

function isWaitingForShortcode(partial) {
  if (settingsMatches(partial.settings(), 'nav_menu_instance')) {
    return true;
  }

  return false;
}

export default function selectiveRefreshFallbackHook() {
  let api = window.wp.customize,
    Partial = api.selectiveRefresh.Partial,
    originalFallback = Partial.prototype.fallback,
    builderLoaded = false,
    builderLoadedHook = _.debounce(() => {
      builderLoaded = true;
    }, 500);

  api.bind('colibri-editor-shortcode-ready', builderLoadedHook);

  api.selectiveRefresh.Partial = Partial.extend({
    fallback(error, placement) {
      if (!builderLoaded && isWaitingForShortcode(this)) {
        api.bind('colibri-editor-preview-ready', () => {
          Vue.nextTick(() => {
            this.renderContent(placement[0]);
          });
        });
      } else {
        let partial = _.get(placement, '0.partial', {});
        let setting_id = _.get(
          _.isFunction(partial.settings) ? partial.settings() : {},
          '0',
        );

        if (
          !top.CP_Customizer.hooks.applyFilters(
            'colibri-is-handled-partial-refresh',
            false,
            setting_id,
            placement,
          )
        ) {
          originalFallback.call(this);
        } else {
          top.CP_Customizer.hooks.doAction(
            'colibri-handle-partial-refresh',
            setting_id,
            placement,
          );
        }
      }
    },
  });
}
