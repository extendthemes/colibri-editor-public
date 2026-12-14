import _ from '@/common/utils/lodash';

let defaultValue = {
  angle: 0,
  widthPercentage: 20,
  topPercentage: 0,
  leftPercentage: 0,
  zIndex: 0,
};

const getFrameOptionsCss = function(multipleImageOptions) {
  let style = {};
  style.transform = `rotate(${multipleImageOptions.angle}deg)`;
  style.width = `${multipleImageOptions.widthPercentage}%`;
  style.top = `${multipleImageOptions.topPercentage}%`;
  style.left = `${multipleImageOptions.leftPercentage}%`;
  style.zIndex = `${multipleImageOptions.zIndex}`;
  style.position = `absolute`;
  style.height = `auto`;
  return style;
};

export default {
  name: 'multipleImage',
  default: defaultValue,
  parser(value) {
    let multipleImageOptions = _.merge({}, defaultValue, value);
    let style = getFrameOptionsCss(multipleImageOptions);
    return style;
  },
};
