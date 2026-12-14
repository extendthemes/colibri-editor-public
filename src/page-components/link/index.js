import linkConfig from '../../common/node-structure/props/link-control';
import _ from '@/common/utils/lodash';

let linkCustomValue = {
};
let linkDefaultValue = _.merge({}, linkConfig.defaultValue, linkCustomValue);

let defaultValue = {
  iconPosition: 'before',
  showIcon: false,
};

let defaultLocalProps = {
  text: 'this is a link',
  link: linkDefaultValue,
  iconName: 'font-awesome/star',
  iconType: 'svg',
  preserveSpace: {
    text: false,
  },
};

let sizeIconOptions = {
  min: 0,
  max: 30,
  step: 1,
};

let spaceIconOptions = {
  min: 0,
  max: 50,
  step: 1,
};

let positionIconOption = [
  { label: 'After', value: 'after' },
  { label: 'Before', value: 'before' },
];

let dimensionsUnits = [{ label: 'PX', value: 'px' }];

export default {
  defaultValue,
  sizeIconOptions,
  positionIconOption,
  spaceIconOptions,
  dimensionsUnits,
  defaultLocalProps,
};
