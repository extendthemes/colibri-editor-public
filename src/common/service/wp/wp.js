import _ from '@/common/utils/lodash';
import { registerVueProperty } from '@/common/utils';
import Vue from 'vue';
import { shortcodeEncode } from '@/common/utils/shortcodes';

let jQuery = top.jQuery;

class Wp {
  get wp() {
    return top.wp;
  }

  get customizer() {
    return top.CP_Customizer;
  }

  get customize() {
    return this.wp.customize;
  }

  get api() {
    return this.wp.customize;
  }
  get previewer() {
    return this.customize.previewer;
  }

  get changeset() {
    return this.customizer.utils.deepClone(this.previewer.query());
  }

  get rest() {
    return this.customizer.IO.rest;
  }

  get preview() {
    return this.customizer.preview;
  }

  data(path, defaultValue = false) {
    return _.get(
      top,
      ['_extendBuilderWPData'].concat(path.split('.')),
      defaultValue,
    );
  }

  previewData(path, defaultValue = false) {
    return _.get(
      Vue.$iframe,
      ['window', 'cpCustomizerPreview'].concat(path.split('.')),
      defaultValue,
    );
  }

  constructor({ app }) {
    this.cachedCalls = {
      shortcodes: {},
    };
  }

  openMediaBrowser({ type, callback, data } = {}) {
    this.customizer.openMediaBrowser(
      type,
      function(src) {
        callback(src);
      },
      data || {},
    );
  }

  renderShortcode({
    callback,
    shortcode,
    invalidateCache = false,
    cache = false,
  } = {}) {
    if (callback && shortcode) {
      let context = {
        query: this.preview.data().queryVars,
        main_query: this.preview.data().mainQueryVars,
      };

      let encodedShortcode = shortcodeEncode(shortcode);
      let currentChangeset = this.changeset;

      if (this.cachedCalls.shortcodes[encodedShortcode]) {
        if (invalidateCache) {
          this.cachedCalls.shortcodes[encodedShortcode] = undefined;
        } else {
          callback({
            html: this.cachedCalls.shortcodes[encodedShortcode],
          });
          return;
        }
      }

      let self = this;
      let data = _.extend(_.omit(currentChangeset, ['customized']), {
        action: 'colibri_page_builder_shortcode_refresh',
        shortcode: encodedShortcode,
        _wpnonce: this.data('cp_shortcode_refresh_nonce'),
        context,
        _: Date.now(),
      });

      jQuery
        .ajax({
          url: ajaxurl,
          method: 'POST',
          data,
        })
        .done(function(response) {
          let html = response;
          if (response && typeof response === 'object') {
            if (!response.success || !response.data || typeof response.data.html !== 'string') {
              return;
            }
            html = response.data.html;
          }
          if (html != -1) {
            if (cache) {
              self.cachedCalls.shortcodes[encodedShortcode] = html;
            }
            callback({
              html,
            });
          }
        });
    }
  }

  handleSidebarTransitionNone() {
    try {
      if (this.transitionTimeoutIn) {
        clearTimeout(this.transitionTimeoutIn);
      }
      if (this.transitionTimeoutOut) {
        clearTimeout(this.transitionTimeoutOut);
      }
      this.transitionTimeoutIn = setTimeout(() => {
        if (document.body.classList.contains('h-sidebar-transform-none')) {
          document.body.classList.remove('h-sidebar-transform-none');
        }
        if (
          !document.querySelector(
            '.wp-full-overlay-sidebar-content >.cover.focused',
          )
        ) {
          return;
        }
        document.body.classList.add('h-sidebar-transform-none');
        this.transitionTimeoutOut = setTimeout(() => {
          document.body.classList.remove('h-sidebar-transform-none');
        }, 500);
      }, 500);
    } catch (e) {}
  }
  moveCustomizerIn(current_type) {
    let $wpOverlay = jQuery('.wp-full-overlay');

    switch (current_type) {
      case 'section':
        $wpOverlay.addClass('section-open');
        break;
      case 'panel':
        $wpOverlay.removeClass('section-open');

        this.customize.panel('page_content_panel').focus({
          completeCallback() {
            $wpOverlay.addClass('in-sub-panel');
          },
        });
        this.handleSidebarTransitionNone();
        break;
      default:
        if ($wpOverlay.hasClass('in-sub-panel')) {
          $wpOverlay.addClass('section-open');
        } else {
          $wpOverlay.addClass('in-sub-panel');
        }
    }
  }

  moveCustomizerOut(current_type) {
    let $wpOverlay = jQuery('.wp-full-overlay');
    switch (current_type) {
      case 'section':
        $wpOverlay.removeClass('section-open');
        break;
      case 'panel':
        $wpOverlay.removeClass('section-open');
        $wpOverlay.removeClass('in-sub-panel');

        this.customize.panel('page_content_panel').focus({
          completeCallback() {
          },
        });
        if (this.transitionTimeoutIn) {
          clearTimeout(this.transitionTimeoutIn);
        }
        if (this.transitionTimeoutOut) {
          clearTimeout(this.transitionTimeoutOut);
        }
        if (document.body.classList.contains('h-sidebar-transform-none')) {
          document.body.classList.remove('h-sidebar-transform-none');
        }
        break;
      case 'generalSettingsPanel':
        $wpOverlay.removeClass('section-open');

        if (
          jQuery('#sub-accordion-panel-general_settings:not(.current-panel)')
            .length > 0
        ) {
          jQuery('#accordion-panel-general_settings > *:first-child').click();
        }
        break;
      default:
        if ($wpOverlay.hasClass('section-open')) {
          $wpOverlay.removeClass('section-open');
        } else {
          $wpOverlay.removeClass('in-sub-panel');
        }
    }
  }

  customizerFocusEntity($store, entity_type, entity_selector) {
    let promise = new Promise((resolve, reject) => {
      $store.dispatch('page/SET_SELECTED_NODE', -1);
      Vue.nextTick(() => {
        try {
          let entity = this.customize[entity_type](entity_selector);
          if (entity) {
            _.delay(() => {
              entity.focus();
              resolve(entity);
            }, 100);
          } else {
            throw 'Entity not found';
          }
        } catch (e) {
          reject();
        }
      });
    });

    return promise;
  }

  install(Vue, options) {
    registerVueProperty('wp', {
      get: () => {
        return this;
      },
    });
  }
  getPageType() {
    return Vue.$wp.previewData('currentPageType', {});
  }
  isFrontPage() {
    let pageType = this.getPageType();
    return pageType.isFrontPage;
  }
  isInnerPage() {
    return !this.isFrontPage();
  }
  isPage() {
    let pageType = this.getPageType();
    return pageType.isPage;
  }
  isArchive() {
    let pageType = this.getPageType();
    return pageType.isArchive;
  }
  isPost() {
    let pageType = this.getPageType();
    return pageType.isPost;
  }
  isSearch() {
    let pageType = this.getPageType();
    return pageType.isSearch;
  }
  is404() {
    let pageType = this.getPageType();
    return pageType.is404;
  }
  isWooArchive() {
    let pageType = this.getPageType();
    return pageType.isWooArchive;
  }
  isWooProduct() {
    let pageType = this.getPageType();
    return pageType.isWooProduct;
  }
  isDraft() {
    return this.api.state('selectedChangesetStatus').get() === 'draft';
  }
  _setStateSaved() {
    let api = this.api;
    api.each(function(setting) {
      setting._dirty = false;
    });
    api.state('saved').set(true);
  }
  setStatusPublished() {
    this._setStateSaved();
    this.api.state('changesetStatus').set('trash');
  }
  setStatusDraftPublished() {
    this._setStateSaved();
    this.api.state('changesetStatus').set('draft');
  }
}

const installWp = (Vue, { app }) => {
  Vue.use(new Wp({ app }));
};

export { installWp };
