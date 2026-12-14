import _ from '@/common/utils/lodash';
import { mediasById } from '@/common/node-structure/medias';

export const HorizontalAlignValues = {
  LEFT: 'start',
  CENTER: 'center',
  RIGHT: 'end',
};

let horizontalAlignOptions = [
  {
    value: HorizontalAlignValues.LEFT,
    label: 'Left',
    iconPath: 'font-awesome/align-left',
  },
  {
    value: HorizontalAlignValues.CENTER,
    label: 'Center',
    iconPath: 'font-awesome/align-center',
  },
  {
    value: HorizontalAlignValues.RIGHT,
    label: 'Right',
    iconPath: 'font-awesome/align-right',
  },
];

let defaultValue = 'start';

let horizontalAlignOptionsDefaults = {
  flexDirection: 'row',
};

const computeHorizontalAlignClasses = function(alignByMedia, options = {}) {
  let classes = [];

  let optionsWithDefaults = _.merge(
    {},
    horizontalAlignOptionsDefaults,
    options,
  );

  let alignPrefix = '';

  switch (optionsWithDefaults.flexDirection) {
    case 'row':
      if (optionsWithDefaults.self) {
        alignPrefix = 'justify-self-';
      } else {
        alignPrefix = 'justify-content-';
      }

      break;
    case 'column':
      if (optionsWithDefaults.self) {
        alignPrefix = 'align-self-';
      } else {
        alignPrefix = 'align-items-';
      }

      break;
  }

  _.each(alignByMedia, (property, media) => {
    if (property) {
    let gridPrefix = _.get(mediasById[media], 'gridPrefix', false);
      classes.push(
        alignPrefix + (gridPrefix ? gridPrefix + '-' : '') + property,
      );
    }
  });

  return classes;
};

const HorizontalAlignProp = {
  defaultValue,
  horizontalAlignOptions,
  computeHorizontalAlignClasses,
  HorizontalAlignValues,
};
export { HorizontalAlignProp, horizontalAlignOptions };
export default HorizontalAlignProp;
