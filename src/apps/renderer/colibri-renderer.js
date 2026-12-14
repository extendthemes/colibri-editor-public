import { cleanRulesNodesRefs, prepareInitData } from '@/common/utils/init';
import { mediasById } from '@/common/node-structure/medias';
import Vue from 'vue';
import '@/page-components';
import HtmlRenderer from '@/components/page-frame/renderers/HtmlRenderer';
import { normalizeInput } from '@/apps/renderer/utils';
import { generatePartialMeta } from '@/page-components/base/export/export-store';
import { ColibriAppBase } from '@/apps/iframe/app-base';
import store from '@/store';
import { globalStyleMixin } from '@/page-components/body/style';
import { colibriDecompress, compress } from '@/common/utils/compress';
import { sanitizeBuilderData } from '@/common/utils/remote-content';

const delayAsync = async wait => {
  return new Promise(resolve => {
    _.delay(resolve, wait);
  });
};

import StyleManager from '@/page-components/base/style-manager';
import Service from '@/apps/renderer/service';
import pako from 'pako';
import { registerVueProperty } from '@/common/utils';

Vue.use(StyleManager, { medias: mediasById, render: false });
Vue.use(Service, {});

class ColibriRenderer extends ColibriAppBase {
  constructor(
    options = {
      store: null,
    },
  ) {
    super(options || {});

    let self = this;
    registerVueProperty('app', {
      get() {
        return self;
      },
    });

    this.options = options;
    this.silent = _.get(options, 'silent', false);
    this.initSaveRenderer();
  }

  get renderCssOnCreated() {
    return true;
  }

  get styleManager() {
    return Vue.$styleManager;
  }

  ensureUi() {
    let mountPoint = document.querySelector('.colibri-renderer-main');
    if (!mountPoint) {
      mountPoint = document.createElement('div');
      document.body.appendChild(mountPoint);
      mountPoint.classList.add('colibri-renderer-main');
    }
    if (!this.ui) {
      this.ui = new Vue({
        data: {
          show: true,
        },
        template: '<div/>',
      });
      this.ui.$mount(mountPoint);
    }
  }

  initSaveRenderer() {
    let saveRenderer = new Vue({
      store: this.store,
      components: { HtmlRenderer },
      mixins: [globalStyleMixin],
      methods: {
        async html(parts) {
          let html = saveRenderer.$children[0].render(parts);
          return html;
        },
      },
      template: '<html-renderer/>',
    });
    saveRenderer.$mount();
    this._saveRenderer = saveRenderer;
  }

  get saveRenderer() {
    return this._saveRenderer;
  }

  generatePartialMeta(partial) {
    return generatePartialMeta(partial);
  }

  setIcons(svgIcons) {
    if (svgIcons) {
      Vue.$service.setValue('svgIconsList', svgIcons);
      store.dispatch('site/UPDATE_SVG_LIST');
    }
  }

  load(input) {
    let toLoad = normalizeInput(input);
    let data = prepareInitData(toLoad);
    _.each(data.pages, page => {
      _.each(page.partials, partial => {
        sanitizeBuilderData(partial.json);
      });
    });
    data = cleanRulesNodesRefs(data);
    super.load(data);
  }

  async generate(data = {}, { svgIcons } = {}) {
    if (_.isString(data)) {
      data = colibriDecompress(data);
    }

    this.setIcons(svgIcons);
    this.load(data);


    let exported = await this.export({ json: false, html: true, css: true });
    let result = {
      ...exported,
    };

    try {
      await this.save(result);
    } catch (e) {
      console.error('save failed', e);
    }
  }

  async save(data) {
    return new Promise((resolve, reject) => {
      this.$service.api.call(
        'partials/update',
        compress(data).replace(/\//gi, '-'),
        result => {
          resolve(result);
        },
        result => {
          reject(result);
        },
      );
    });
  }

  preview(result) {
    jQuery(document.body).attr('id', 'colibri');

    _.each(result.page, partial => {
      jQuery(document.body).append(partial.html);
    });

    let cssString = '';
    let renderedCss = {};
    _.each(result.data.theme.cssById, (cssByDevice, id) => {
      _.each(cssByDevice, (css, device) => {
        if (!_.has(renderedCss, device)) {
          renderedCss[device] = [];
        }
        renderedCss[device].push(css);
      });
    });

    let deviceCss = (rules, device) => {
      let value;
      if (mediasById[device].query) {
        value = `${mediasById[device].query} {${rules.join('\r\n')}`;
      } else {
        value = rules.join('\r\n');
      }
      return value;
    };

    _.each(renderedCss, (rules, device) => {
      cssString += deviceCss(rules, device);
    });

    let style = document.createElement('style');
    document.head.appendChild(style);
    style.cssText = cssString;

  }
}

export { ColibriRenderer };
