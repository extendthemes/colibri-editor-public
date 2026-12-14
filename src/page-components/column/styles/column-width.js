import widthStyle from '@/common/node-structure/styles/width';
import _ from '@/common/utils/lodash';
import { mediasById } from '@/common/node-structure/medias';

const ColumnWidthTypes = {
  FLEX_GROW: 'flexgrow',
  FIT_TO_CONTENT: 'fitToContent',
  CUSTOM: 'custom',
  EQUAL_WIDTH_COLUMNS: 'equalWidthColumns',
};

const ColumnWidthCssValues = {
  [ColumnWidthTypes.FLEX_GROW]: {
    flex: '1 1 0',
    '-ms-flex': '1 1 0%',
    maxWidth: '100%',
  },

  [ColumnWidthTypes.FIT_TO_CONTENT]: {
    flex: '0 0 auto',
    '-ms-flex': '0 0 auto',
    width: 'auto',
    maxWidth: '100%',
  },
};

let widthOptions = [
  { value: ColumnWidthTypes.EQUAL_WIDTH_COLUMNS, label: 'equal width columns' },
  { value: ColumnWidthTypes.CUSTOM, label: 'fixed width' },
  { value: ColumnWidthTypes.FIT_TO_CONTENT, label: 'fit to content' },
  { value: ColumnWidthTypes.FLEX_GROW, label: 'expand to available space' },
];

let defaultValue = {
  type: ColumnWidthTypes.EQUAL_WIDTH_COLUMNS,
  custom: {
    value: '',
    unit: '%',
  },
};

let widthUnits = widthStyle.widthUnits;

let widthUnitsOptions = widthStyle.widthUnitsOptions;

const computeColumnWidthClass = function({ type }, media = 'desktop') {
  let gridPrefix = _.get(mediasById[media], 'gridPrefix', false);
  let gridPrefixString = gridPrefix ? `-${gridPrefix}` : '';

  switch (type) {
    case ColumnWidthTypes.FLEX_GROW:
      return `h-col${gridPrefixString}`;
      break;
    case ColumnWidthTypes.FIT_TO_CONTENT:
    case ColumnWidthTypes.CUSTOM:
      return `h-col${gridPrefixString}-auto`;
      break;
  }
};

const computeColumnWidthClasses = function(columnWidthByMedia) {
  let classes = [];
  _.each(columnWidthByMedia, (property, media) => {
    classes.push(computeColumnWidthClass(property, media));
  });
  return classes;
};

const columnWidthConfig = {
  name: 'columnWidth',
  parser: (value, { node, htmlSupport = true, styledComponent } = {}) => {

    switch (value.type) {
      case ColumnWidthTypes.CUSTOM:
        let customStyle = widthStyle.parser(value[ColumnWidthTypes.CUSTOM]);
        customStyle = _.merge({}, customStyle, {
          flex: '0 0 auto',
          '-ms-flex': '0 0 auto',
        });
        return customStyle;
      case ColumnWidthTypes.FLEX_GROW:
      case ColumnWidthTypes.FIT_TO_CONTENT:
        if (!htmlSupport) {
          return ColumnWidthCssValues[value.type];
        }
    }
    return {};
  },
  ColumnWidthTypes,
  defaultValue,
  widthOptions,
  widthUnits,
  widthUnitsOptions,
  computeColumnWidthClasses,
};

export default columnWidthConfig;

export { columnWidthConfig, computeColumnWidthClass };
