import _ from '@/common/utils/lodash';

let pluginURL = (rel = '') => {
  return _.get(top, '_extendBuilderWPData.plugin_url', '') + '/' + rel;
};

export default pluginURL;
