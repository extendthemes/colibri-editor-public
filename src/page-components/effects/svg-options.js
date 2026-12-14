import _ from '@/common/utils/lodash';

let defaultValue = {
  enabledSvg: false,
  idSvg: 'cloud',
};

const getFrameOptionsCss = function(svgOptionsConfig) {
  return {};
};

export default {
  name: 'svgOptions',
  default: defaultValue,
  parser(value) {
    let svgOptions = _.merge({}, defaultValue, value);
    let style = getFrameOptionsCss(svgOptions);
    return style;
  },
};
