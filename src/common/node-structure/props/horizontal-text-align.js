import { mediasById } from '@/common/node-structure/medias';
import _ from '@/common/utils/lodash';

let defaultValue = 'left';

const HorizontalTextAlignValues = {
  LEFT: 'left',
  CENTER: 'center',
  JUSTIFY: 'justify',
  RIGHT: 'right',
};

let horizontalTextAlignOptions = [
  {
    value: HorizontalTextAlignValues.LEFT,
    label: 'Left',
    iconPath: 'font-awesome/align-left',
  },
  {
    value: HorizontalTextAlignValues.CENTER,
    label: 'Center',
    iconPath: 'font-awesome/align-center',
  },
  {
    value: HorizontalTextAlignValues.RIGHT,
    label: 'Right',
    iconPath: 'font-awesome/align-right',
  },
  {
    value: HorizontalTextAlignValues.JUSTIFY,
    label: 'Justify',
    iconPath: 'font-awesome/align-justify',
  },
];

let horizontalTextAlignOptionsSimple = _.differenceBy(
  horizontalTextAlignOptions,
  [{ value: HorizontalTextAlignValues.JUSTIFY }],
  'value',
);

let getHorizontalTextAlignClasses = function(horizontalTextAlignByMedia) {
  let classes = [];
  _.each(horizontalTextAlignByMedia, (property, media) => {
    let gridPrefix = _.get(mediasById[media], 'gridPrefix', false);

    classes.push('text-' + (gridPrefix ? gridPrefix + '-' : '') + property);
  });

  return classes;
};

export { HorizontalTextAlignValues };

export default {
  defaultValue,
  HorizontalTextAlignValues,
  horizontalTextAlignOptions,
  horizontalTextAlignOptionsSimple,
  getHorizontalTextAlignClasses,
};
