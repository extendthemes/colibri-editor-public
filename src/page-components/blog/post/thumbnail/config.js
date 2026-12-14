import { ObjectFitValues } from '@/common/node-structure/styles/object';
import {
  properties,
  coordinatePositionToText,
} from '@/common/node-structure/styles/background/image';
import _ from '@/common/utils/lodash';

const FitLabels = {
  [ObjectFitValues.FILL]: 'Natural Size',
  [ObjectFitValues.NONE]: 'Crop',
};

const ObjectFitOptions = [];
_.each(ObjectFitValues, value => {
  ObjectFitOptions.push({
    label: _.get(FitLabels, value, _.upperFirst(value)),
    value,
  });
});

const opacityOptions = {
  min: 0,
  max: 1,
  step: 0.1,
};
const dimensionsUnits = [{ label: 'PX', value: 'px' }];
const displayAsOptions = [
  { label: 'Image element', value: 'image' },
  { label: 'Container with background image', value: 'background' },
];

export default {
  opacityOptions,
  dimensionsUnits,
  displayAsOptions,
  ObjectFitValues,
  ObjectFitOptions,
  position: _.reject(properties.position, { value: 'custom' }),
};
