import { default as ImageDefault, getBackgroundImage } from './image';
import { default as OverlayDefault } from './overlay';
import { default as VideoDefault } from './video';
import { default as slideShowDefault } from './slideshow';
import { isNotEmptyButCanBeZero } from '@/common/utils';
import _ from '@/common/utils/lodash';
import Vue from 'vue';
import { getNodeSettings } from '@/common/node-structure/settings';

const BACKGROUND_TYPES_VALUES = {
  NONE: 'none',
  IMAGE: 'image',
  GRADIENT: 'gradient',
  VIDEO: 'video',
  SLIDESHOW: 'slideshow',
};

let BackgroundTypes = [
  { label: 'None', value: BACKGROUND_TYPES_VALUES.NONE },
  { label: 'Image', value: BACKGROUND_TYPES_VALUES.IMAGE },
  { label: 'Gradient', value: BACKGROUND_TYPES_VALUES.GRADIENT },
  { label: 'Video', value: BACKGROUND_TYPES_VALUES.VIDEO },
  { label: 'Slideshow', value: BACKGROUND_TYPES_VALUES.SLIDESHOW },
];

let defaultValue = {
  type: 'none',
  color: '',
  image: ImageDefault,
  video: VideoDefault,
  overlay: OverlayDefault,
  slideshow: slideShowDefault,
};

let getBackgroundImageCss = function(image) {
  let computedStyle = {};

  if (isNotEmptyButCanBeZero(image.position)) {
    computedStyle.backgroundPosition = image.position;
  }

  if (isNotEmptyButCanBeZero(image.size)) {
    let sizeCustomX = image.sizeCustom.x;
    let sizeCustomY = image.sizeCustom.y;
    if (image.size === 'custom') {
      let bgSizeX = 'auto';
      let bgSizeY = 'auto';
      if (
        isNotEmptyButCanBeZero(sizeCustomX.value) &&
        isNotEmptyButCanBeZero(sizeCustomX.unit)
      ) {
        bgSizeX = `${sizeCustomX.value}${sizeCustomX.unit}`;
      }
      if (
        isNotEmptyButCanBeZero(sizeCustomY.value) &&
        isNotEmptyButCanBeZero(sizeCustomY.unit)
      ) {
        bgSizeY = `${sizeCustomY.value}${sizeCustomY.unit}`;
      }
      computedStyle.backgroundSize = `${bgSizeX} ${bgSizeY}`;
    } else {
      computedStyle.backgroundSize = image.size;
    }
  }

  let position = image.position;

  if (!_.isString(position)) {
    position = `${image.position.x}% ${image.position.y}%`;
  }

  computedStyle.backgroundImage = getBackgroundImage(image.source);
  computedStyle.backgroundPosition = position;
  computedStyle.backgroundAttachment = image.attachment;
  computedStyle.backgroundRepeat = image.repeat;

  return computedStyle;
};

const getBackgroundNoneCss = colorIsSet => {
  let computedStyle = {};
  if (!colorIsSet) {
    computedStyle.backgroundColor = 'unset';
  }
  computedStyle.backgroundImage = 'none';

  return computedStyle;
};
let background = {
  name: 'background',
  parser(value, { node } = {}) {
    let unsetColorOnEmpty = true;
    if (node) {
      let settings = getNodeSettings(node);
      unsetColorOnEmpty = _.get(
        settings,
        ['background', 'unsetColorOnEmpty'],
        true,
      );
    }

    let background = _.merge({}, defaultValue, value);
    let style = {};
    let colorIsSet = false;
    if (background.color && background.type !== 'gradient') {
      style.backgroundColor = background.color;
      colorIsSet = true;
    }
    if (!unsetColorOnEmpty && !colorIsSet && background.type !== 'gradient') {
      colorIsSet = true;
    }

    switch (background.type) {
      case BACKGROUND_TYPES_VALUES.IMAGE:
      case BACKGROUND_TYPES_VALUES.GRADIENT:
        {
          let image = _.merge(
            { source: { type: background.type } },
            background.image[0],
          );
          style = _.merge(
            style,
            getBackgroundImageCss(image),
          );
        }
        break;
      case BACKGROUND_TYPES_VALUES.NONE:
        style = _.merge(style, getBackgroundNoneCss(colorIsSet));
        break;
    }

    return style;
  },
  default: defaultValue,
};
export { BackgroundTypes, BACKGROUND_TYPES_VALUES, getBackgroundImageCss };
export default background;
