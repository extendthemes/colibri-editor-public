import _ from '@/common/utils/lodash';
import { ServiceStub } from '@/common/service/stub/stub';

class ServiceBase extends ServiceStub {
  constructor({ io, rest = {}, api = {} } = {}) {
    super();
    this.__cache__ = {};
    this.io = io;
    this.api = api;
    this.rest = rest;
  }

  setValue(path, value) {
    _.set(this.__cache__, path, value);
  }

  getValue(path, defaultValue) {
    return _.get(this.__cache__, path, defaultValue);
  }

  resource({ path }) {
    return new Promise(resolve => {
      top.extendBuilderResources &&
        top.extendBuilderResources.get(path, value => {
          resolve(value);
        });
    });
  }

  renderShortcode() {}

  openMediaBrowser({ type, callback, data }) {}
}

export { ServiceBase };
