import { evaluate } from '@/common/string-variables';

import _ from '@/common/utils/lodash';
import tinycolor from 'tinycolor2';
import colibriStaticAssetURL from '@/common/utils/colibri-static-asset-url';

let defaultValue = [
  {
    source: {
      type: 'image',
      url: colibriStaticAssetURL(
        'beach-landscape-sea-water-nature-sand-1061655-pxhere.com.jpg',
      ),
      useFeaturedImg: false,
      gradient: {
        angle: 0,
        steps: [
          {
            position: 0,
            color: 'rgba(244,59,71,0.80)',
          },
          {
            position: 100,
            color: 'rgba(69,58,148,0.80)',
          },
        ],
      },
    },
    position: 'center center',
    useParallax: false,
    repeat: 'no-repeat',
    size: 'cover',
    sizeCustom: {
      x: {
        value: '',
        unit: '%',
      },
      y: {
        value: '',
        unit: '%',
      },
    },
    attachment: 'scroll',
  },
];

let properties = {
  position: [
    { label: 'Top Left', value: 'top left' },
    { label: 'Top Center', value: 'top center' },
    { label: 'Top Right', value: 'top right' },
    { label: 'Center Left', value: 'center left' },
    { label: 'Center Center', value: 'center center' },
    { label: 'Center Right', value: 'center right' },
    { label: 'Bottom Left', value: 'bottom left' },
    { label: 'Bottom Center', value: 'bottom center' },
    { label: 'Bottom Right', value: 'bottom right' },
    { label: 'Custom', value: 'custom' },
  ],
  attachment: [
    { label: 'Scroll', value: 'scroll' },
    { label: 'Fixed', value: 'fixed' },
  ],
  repeat: [
    { label: 'No Repeat', value: 'no-repeat' },
    { label: 'Repeat', value: 'repeat' },
    { label: 'Repeat X', value: 'repeat-x' },
    { label: 'Repeat Y', value: 'repeat-y' },
  ],
  size: [
    { label: 'Auto', value: 'auto' },
    { label: 'Cover', value: 'cover' },
    { label: 'Contain', value: 'contain' },
    { label: 'Custom', value: 'custom' },
  ],
};

let positionMapping = {
  'top left': { x: 0, y: 0 },
  'top center': { x: 50, y: 0 },
  'top right': { x: 100, y: 0 },
  'center left': { x: 0, y: 50 },
  'center center': { x: 50, y: 50 },
  'center right': { x: 100, y: 50 },
  'bottom left': { x: 0, y: 100 },
  'bottom center': { x: 50, y: 100 },
  'bottom right': { x: 100, y: 100 },
};

let coordinatePositionToText = toTest => {
  let result = _.map(positionMapping, function(value, key) {
    if (value.x === toTest.x) {
      if (value.y === toTest.y) {
        return key;
      }
    }

    return false;
  }).filter(function(value) {
    return value;
  });

  if (result && result.length) {
    return result[0];
  }

  return false;
};

export const applyGradientAlpha = function(gradient, alpha = 0.8) {
  _.each(gradient.steps, (value, key) => {
    value.color = tinycolor(value.color)
      .setAlpha(alpha)
      .toRgbString();
  });
  return gradient;
};

export const getBackgroundGradientCss = function(style) {
  let backgroundImage =
    'linear-gradient(0, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)';

  try {
    let steps = style.steps
      .map(
        step =>
          ` ${
            step.color ? evaluate(step.color, 'theme.colors') : 'transparent'
          } ${step.position}%`,
      )
      .join(',');

    backgroundImage = `linear-gradient(${style.angle}deg, ${steps})`;
  } catch (e) {}
  return backgroundImage;
};
export const getBackgroundImage = function(source) {
  switch (source.type) {
    case 'image':
      return `url("${source.url}")`;
    case 'gradient':
      return getBackgroundGradientCss(source.gradient);
  }
  return '';
};
export {
  properties,
  defaultValue as default,
  positionMapping,
  coordinatePositionToText,
};
