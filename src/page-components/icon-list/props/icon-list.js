import _ from '@/common/utils/lodash';
import linkConfig from '@/common/node-structure/props/link-control';
import { VerticalAlignValues } from '@/common/node-structure/props/vertical-align';

let linkCustomValue = {};
let linkDefaultValue = _.merge({}, linkConfig.defaultValue, linkCustomValue);

let iconListDefault = {
  title: 'List',
  link: linkDefaultValue,
  text: 'List item',
  allIcons: false,
  icon: 'font-awesome/check',
  type: 'svg',
};

let defaultValue = {
  listLayout: 'vertical',
  listDivider: false,
  iconAndTextAlign: VerticalAlignValues.MIDDLE,
};

let defaultLocalProps = {
  iconList: [],
};

export const getDefaultIconList = function() {
  const items = 3;
  let list = [];
  for (let i = 0; i < items; i++) {
    list.push(iconListDefault);
  }
  return list;
};

let listLayoutOptions = [
  {
    value: 'vertical',
    label: 'Vertical',
    iconPath: 'font-awesome/ellipsis-v-solid',
  },
  {
    value: 'horizontal',
    label: 'Horizontal',
    iconPath: 'font-awesome/ellipsis-h-solid',
  },
];

let sizeDividerOptions = {
  min: 0,
  max: 100,
  step: 1,
};

let thicknessOptions = {
  min: 0,
  max: 10,
  step: 1,
};

let procentUnits = [{ label: '%', value: '%' }];

const stylesBorder = [
  { label: 'Solid', value: 'solid' },
  { label: 'Dashed', value: 'dashed' },
  { label: 'Dotted', value: 'dotted' },
  { label: 'Double', value: 'double' },
  { label: 'Groove', value: 'groove' },
  { label: 'Ridge', value: 'ridge' },
  { label: 'Inset', value: 'inset' },
  { label: 'Outset', value: 'outset' },
  { label: 'Hidden', value: 'hidden' },
];

export default {
  iconListDefault,
  defaultValue,
  defaultLocalProps,
  listLayoutOptions,
  sizeDividerOptions,
  thicknessOptions,
  procentUnits,
  stylesBorder,
};
