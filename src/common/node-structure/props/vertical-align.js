import _ from '@/common/utils/lodash';
import { mediasById } from '@/common/node-structure/medias';

export const VerticalAlignValues = {
  TOP: 'start',
  MIDDLE: 'center',
  BOTTOM: 'end',
};

let defaultValue = VerticalAlignValues.MIDDLE;

let verticalAlignOptions = [
  { value: VerticalAlignValues.TOP, label: 'Top' },
  { value: VerticalAlignValues.MIDDLE, label: 'Middle' },
  { value: VerticalAlignValues.BOTTOM, label: 'Bottom' },
];

let verticalAlignOptionsDefaults = {
  flexDirection: 'row',
};

const computeVerticalAlignClasses = function(alignByMedia, options = {}) {
  let classes = [];

  let optionsWithDefaults = _.merge({}, verticalAlignOptionsDefaults, options);

  let alignPrefix = '';

  switch (optionsWithDefaults.flexDirection) {
    case 'row':
      alignPrefix = 'align-items-';
      break;
    case 'column':
      alignPrefix = 'justify-content-';
      break;
  }

  if (optionsWithDefaults.self) {
    alignPrefix = 'align-self-';
  }

  _.each(alignByMedia, (property, media) => {
    let gridPrefix = _.get(mediasById[media], 'gridPrefix', false);
    if (property) {
      classes.push(
        alignPrefix + (gridPrefix ? gridPrefix + '-' : '') + property,
      );
    }
  });

  return classes;
};

export default {
  default: defaultValue,
  verticalAlignOptions,
  computeVerticalAlignClasses,
};
