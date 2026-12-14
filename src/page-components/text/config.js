let defaultValue = {
  type: 'normal',
};

let defaultLocalProps = {
  content:
    '<p>Lorem ipsum dolor sit amet, at mei dolore tritani repudiandae. In his nemore temporibus consequuntur, vim ad prima vivendum consetetur. Viderer feugiat at pro, mea aperiam</p>',
};

const UNOREDERED_LIST_TYPE_VALUES = {
  DISC: 'disc',
  CIRCLE: 'circle',
  SQUARE: 'square',
};
const UNOREDERED_LIST_TYPE_OPTIONS = [
  { label: 'Full Circle', value: UNOREDERED_LIST_TYPE_VALUES.DISC },
  { label: 'Circle', value: UNOREDERED_LIST_TYPE_VALUES.CIRCLE },
  { label: 'Square', value: UNOREDERED_LIST_TYPE_VALUES.SQUARE },
];
const UNORDERED_LIST_TYPE = {
  VALUES: UNOREDERED_LIST_TYPE_VALUES,
  OPTIONS: UNOREDERED_LIST_TYPE_OPTIONS,
  DEFAULT: UNOREDERED_LIST_TYPE_VALUES.DISC,
};
const ORDERED_LIST_TYPE_VALUES = {
  DECIMAL: 'decimal',
  LOWER_ALPHA: 'lower-alpha',
  UPPER_ALPHA: 'upper-alpha',
  LOWER_ROMAN: 'lower-roman',
  UPPER_ROMAN: 'upper-roman',
};
const ORDERED_LIST_TYPE_OPTIONS = [
  { label: 'Decimal', value: ORDERED_LIST_TYPE_VALUES.DECIMAL },
  { label: 'Lower Alphanumeric', value: ORDERED_LIST_TYPE_VALUES.LOWER_ALPHA },
  { label: 'Upper Alphanumeric', value: ORDERED_LIST_TYPE_VALUES.UPPER_ALPHA },
  { label: 'Lower Roman', value: ORDERED_LIST_TYPE_VALUES.LOWER_ROMAN },
  { label: 'Upper Roman', value: ORDERED_LIST_TYPE_VALUES.UPPER_ROMAN },
];
const ORDERED_LIST_TYPE = {
  VALUES: ORDERED_LIST_TYPE_VALUES,
  OPTIONS: ORDERED_LIST_TYPE_OPTIONS,
  DEFAULT: ORDERED_LIST_TYPE_VALUES.DECIMAL,
};

const PROPERTIES = {
  UNORDERED_LIST_TYPE,
  ORDERED_LIST_TYPE,
};
export { defaultValue, defaultLocalProps, PROPERTIES };
