import _ from '@/common/utils/lodash';

let colibriDebug = () => {
  if (typeof window === 'undefined') {
    return false;
  }

  return _.get(window, '_extendBuilderWPData.debug', false);
};

export default colibriDebug;
