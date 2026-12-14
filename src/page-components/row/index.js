import { VerticalAlignValues } from '@/common/node-structure/props/vertical-align';
import { HorizontalAlignValues } from '@/common/node-structure/props/horizontal-align';
import {
  GapValues as GapValueTemp,
  columnGapTypes,
  columnInnerGapTypes,
  columnGapPreviewSizes,
  defaultValue as gapDefaultValue,
  mobileDefaultValue as mobileGapDefaultValue,
  computeHorizontalColumnsGapClasses,
  computeHorizontalColumnsInnerGapClasses,
  computeVerticalColumnsInnerGapClasses,
  computeVerticalColumnsGapClasses,
  computeHorizontalColumnsContainerGapClasses,
  computeVerticalColumnsContainerGapClasses,
} from '@/page-components/row/components/column-spacing/index';

export const GapValues = GapValueTemp;

const LayoutTypes = {
  COLUMNS: 'columns',
  GRID: 'grid',
};

let layoutTypesOptions = [
  { value: LayoutTypes.COLUMNS, label: 'Columns' },
  { value: LayoutTypes.GRID, label: 'Grid' },
];

let itemsPerRow = [
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4' },
  { value: 6, label: '6' },
];

let defaultValue = {
  fullBackground: false,
  layout: {
    equalWidth: true,
    equalHeight: true,
    itemsPerRow: 2,
    verticalAlign: VerticalAlignValues.MIDDLE,
    horizontalAlign: HorizontalAlignValues.CENTER,
    ...gapDefaultValue,
  },
};

let mobileDefaultValue = {
  layout: {
    itemsPerRow: 1,
    ...mobileGapDefaultValue,
  },
};


const Ui = {
  columnGapPreviewSizes,
  itemsPerRow,
  layoutTypesOptions,
  columnGapTypes,
  columnInnerGapTypes,
};

export const Row = {
  LayoutTypes,
  GapValues,
  Ui,
};

export default {
  defaultValue,
  mobileDefaultValue,
  computeHorizontalColumnsGapClasses,
  computeHorizontalColumnsInnerGapClasses,
  computeVerticalColumnsInnerGapClasses,
  computeVerticalColumnsGapClasses,
  computeHorizontalColumnsContainerGapClasses,
  computeVerticalColumnsContainerGapClasses,
};
