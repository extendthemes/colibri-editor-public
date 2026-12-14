import { ServiceBase } from '@/common/service/base/service';

import { registerVueProperty } from '@/common/utils';
import { installWp } from '@/common/service/wp/wp';
import { WpIO, WpRest } from '@/common/service/wp/io';
import { Api } from '@/common/service/wp/api';

let service;
let wpApiSettings = top.wpApiSettings;
let wp = top.wp;

const createService = (Vue, options = {}) => {
  installWp(Vue, options);

  class WPCustomizerService extends ServiceBase {
    get provider() {
      return Vue.$wp;
    }

    renderShortcode(options) {
      return this.provider.renderShortcode(options);
    }

    openMediaBrowser({ type, callback, data }) {
      return this.provider.openMediaBrowser({ type, callback, data });
    }
  }

  let io = new WpIO({ wp });
  let rest = new WpRest({ io, wpApiSettings });
  let api = new Api();

  return new WPCustomizerService({ io, rest, api });
};

export default {
  install(Vue, options = {}) {
    service = createService(Vue, options);

    registerVueProperty('service', {
      get: () => {
        return service;
      },
    });
  },
};
