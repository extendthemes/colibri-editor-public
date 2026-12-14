import { prefixMediaClasses } from '@/common/node-structure/medias';
import GapCustomStyleHelper from './gap-custom-style-helper';

const GapValues = {
  NONE: 0,
  SMALL: 1,
  MEDIUM: 2,
  LARGE: 3,
  EXTRA_LARGE: 4,
  INHERIT: null,
  CUSTOM: 'custom',
};

let columnGapTypes = [
  { value: GapValues.NONE, label: 'No gap' },
  { value: GapValues.SMALL, label: 'S' },
  { value: GapValues.MEDIUM, label: 'M' },
  { value: GapValues.LARGE, label: 'L' },
  { value: GapValues.CUSTOM, label: 'Custom' },
];

let columnInnerGapTypes = [
  ...columnGapTypes,
  { value: GapValues.INHERIT, label: 'Inherit' },
];

let columnGapPreviewSizes = {
  [GapValues.NONE]: '0px',
  [GapValues.SMALL]: '6px',
  [GapValues.MEDIUM]: '12px',
  [GapValues.LARGE]: '18px',
  [GapValues.EXTRA_LARGE]: '20px',
};
let defaultCustomValue = {
  unit: 'px',
  value: '',
};
let defaultCustomOptions = {
  custom: {
    horizontalGap: defaultCustomValue,
    verticalGap: defaultCustomValue,
    horizontalInnerGap: defaultCustomValue,
    verticalInnerGap: defaultCustomValue,
  },
};
let defaultValue = {
  horizontalGap: GapValues.MEDIUM,
  verticalGap: GapValues.MEDIUM,
  horizontalInnerGap: GapValues.MEDIUM,
  verticalInnerGap: GapValues.MEDIUM,
  ...defaultCustomOptions,
};
let mobileDefaultValue = {
  horizontalGap: GapValues.NONE,
  outerGapLinked: false,
};

const customValueUnits = [{ label: 'px', value: 'px' }];
const customValueUnitsSettings = {
  px: {
    min: 0,
    max: 100,
    step: 1,
  },
};
const customValueLimits = {
  units: customValueUnits,
  unitsSettings: customValueUnitsSettings,
};
const computeHorizontalColumnsGapClasses = function(gapsByMedia) {
  return prefixMediaClasses(gapsByMedia, 'gutters-col');
};

const computeHorizontalColumnsInnerGapClasses = function(gapsByMedia) {
  return prefixMediaClasses(gapsByMedia, 'h-px');
};

const computeVerticalColumnsInnerGapClasses = function(gapsByMedia) {
  return prefixMediaClasses(gapsByMedia, 'v-inner');
};

const computeVerticalColumnsGapClasses = function(gapsByMedia) {
  return prefixMediaClasses(gapsByMedia, 'gutters-col-v');
};

const computeHorizontalColumnsContainerGapClasses = function(gapsByMedia) {
  return prefixMediaClasses(gapsByMedia, 'gutters-row');
};

const computeVerticalColumnsContainerGapClasses = function(gapsByMedia) {
  return prefixMediaClasses(gapsByMedia, 'gutters-row-v');
};

export {
  GapValues,
  columnGapTypes,
  columnInnerGapTypes,
  columnGapPreviewSizes,
  defaultValue,
  mobileDefaultValue,
  customValueLimits,
  computeHorizontalColumnsGapClasses,
  computeHorizontalColumnsInnerGapClasses,
  computeVerticalColumnsInnerGapClasses,
  computeVerticalColumnsGapClasses,
  computeHorizontalColumnsContainerGapClasses,
  computeVerticalColumnsContainerGapClasses,
  GapCustomStyleHelper,
  defaultCustomValue,
};
export default {
  GapValues,
  columnGapTypes,
  columnInnerGapTypes,
  columnGapPreviewSizes,
  defaultValue,
  mobileDefaultValue,
  customValueLimits,
  computeHorizontalColumnsGapClasses,
  computeHorizontalColumnsInnerGapClasses,
  computeVerticalColumnsInnerGapClasses,
  computeVerticalColumnsGapClasses,
  computeHorizontalColumnsContainerGapClasses,
  computeVerticalColumnsContainerGapClasses,
  GapCustomStyleHelper,
  defaultCustomValue,
};
