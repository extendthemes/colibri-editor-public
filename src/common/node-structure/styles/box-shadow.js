import { isNotEmptyButCanBeZero } from '@/common/utils';

export const positionOptions = [
  { label: 'Outline', value: '' },
  { label: 'Inset', value: 'inset' },
];

let defaultValue = {
  enabled: false,
  layers: [
    {
      color: 'rgba(0,0,0,0.5)',
      blur: '10',
      spread: '2',
      x: '0',
      y: '0',
      inset: '',
    },
  ],
};

import _ from '@/common/utils/lodash';

let getBoxShadowCss = function(options) {
  let boxShadowOptions = options.layers[0];
  let enabled = options.enabled;
  let computedStyle = {};
  if (!enabled) {
    return {
      boxShadow: 'none',
    };
  }

  if (
    isNotEmptyButCanBeZero(boxShadowOptions.x) &&
    isNotEmptyButCanBeZero(boxShadowOptions.y) &&
    isNotEmptyButCanBeZero(boxShadowOptions.blur) &&
    isNotEmptyButCanBeZero(boxShadowOptions.spread) &&
    isNotEmptyButCanBeZero(boxShadowOptions.color)
  ) {
    computedStyle.boxShadow = `${boxShadowOptions.x}px ${
      boxShadowOptions.y
    }px ${boxShadowOptions.blur}px ${boxShadowOptions.spread}px ${
      boxShadowOptions.color
    } ${boxShadowOptions.inset}`;
  }
  return computedStyle;
};

let boxShadow = {
  name: 'boxShadow',
  parser(value) {
    let boxShadow = _.merge({}, defaultValue, value);
    let style = getBoxShadowCss(boxShadow);
    return style;
  },
  default: defaultValue,
};

export default boxShadow;
