import linkConfig from '../../common/node-structure/props/link-control';
import _ from '@/common/utils/lodash';
import { withProMoreOptions } from '@/common/utils/index';

let linkCustomValue = {};
let linkDefaultValue = _.merge({}, linkConfig.defaultValue, linkCustomValue);

let defaultHeaderNumber = '1';
let defaultHeaderTag = `h${defaultHeaderNumber}`;

const TypeAnimationValues = {
  TYPE: 'type',
  ROTATE_1: 'rotate-1',
  ROTATE_2: 'rotate-2',
  ROTATE_3: 'rotate-3',
  LOADING_BAR: 'loading-bar',
  SLIDE: 'slide',
  CLIP: 'clip',
  ZOOM: 'zoom',
  SCALE: 'scale',
  PUSH: 'push',
};

const typeHighlightedValues = {
  CIRCLE: 'circle',
  CURLY: 'curly',
  UNDERLINE: 'underline',
  DOUBLE: 'double',
  DOUBLE_UNDERLINE: 'double-underline',
  UNDERLINE_ZIGZAG: 'underline-zigzag',
  DIAGONAL: 'diagonal',
  STRIKETHROUGH: 'strikethrough',
  X: 'x',
};

let defaultValue = {
  headerType: defaultHeaderNumber,
  fancy: {
    fancyWord: 'awesome',
    fancyRotatingWords: 'beautiful\namazing\nimpressive',
    typeStyle: 'none',
    typeShape: typeHighlightedValues.CURLY,
    typeAnimation: TypeAnimationValues.ROTATE_1,
    bringToFront: false,
    useRoundedEdges: false,
    animationDuration: { value: '1', unit: 's' },
    type: {
      animationDuration: {
        in: { value: '0.1', unit: 's' },
        out: { value: '0.1', unit: 's' },
      },
    },
  },
};

let defaultLocalProps = {
  link: linkDefaultValue,
  content: `My heading is awesome`,
};

let typeAnimationOptions = [
  { label: '3D flip', value: TypeAnimationValues.ROTATE_1 },
];

typeAnimationOptions = withProMoreOptions(typeAnimationOptions);

let typeHighlightedOptions = [
  { label: 'Curly', value: typeHighlightedValues.CURLY },
];

typeHighlightedOptions = withProMoreOptions(typeHighlightedOptions);

let typeStyleOption = [
  { label: 'None', value: 'none' },
  { label: 'Highlight', value: 'highlighted' },
  { label: 'Rotate', value: 'rotating' },
];

let thicknessOptions = [
  { label: 'Thin', value: '300' },
  { label: 'Bold', value: '600' },
];

let offsetStrokeWidthOptions = {
  min: 0,
  max: 20,
  step: 1,
};

let animationDurationOptions = {
  min: 1,
  max: 10,
  step: 0.1,
};
let typeAnimationDurationOptions = {
  min: 0,
  max: 0.3,
  step: 0.01,
};

let dimensionsUnits = [{ label: 'PX', value: 'px' }];

let timeUnits = [{ label: 's', value: 's' }];

export default {
  defaultValue,
  defaultLocalProps,
  thicknessOptions,
  typeAnimationOptions,
  typeHighlightedOptions,
  typeStyleOption,
  offsetStrokeWidthOptions,
  dimensionsUnits,
  typeAnimationDurationOptions,
  animationDurationOptions,
  timeUnits,
};
