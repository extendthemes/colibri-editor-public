import { registerVueProperty } from '@/common/utils';
import { ServiceBase } from '@/common/service/base/service';

class RendererService extends ServiceBase {}
import { Api } from '@/common/service/wp/api';
export default {
  install(Vue) {
    let service = new RendererService({ api: new Api({ io: {} }) });
    registerVueProperty('service', {
      get: () => {
        return service;
      },
    });
  },
};
