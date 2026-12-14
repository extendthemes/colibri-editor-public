import { isNotEmptyButCanBeZero } from '@/common/utils';

const ObjectFitValues = {
  COVER: 'cover',
  CONTAIN: 'contain',
  NONE: 'none',
  FILL: 'fill',
};

let object = {
  name: 'object',
  parser(value) {
    let computedStyle = {};

    if (isNotEmptyButCanBeZero(value.position)) {
      computedStyle.objectPosition = value.position;
    }

    if (isNotEmptyButCanBeZero(value.fit)) {
      computedStyle.objectFit = value.fit;
    }
    return computedStyle;
  },
};

export default object;
export { ObjectFitValues };
