import { defaultNodeStructure } from '@/common/node-structure/index';
import columnWidth from '@/page-components/column/styles/column-width';
import { VerticalAlignValues } from '@/common/node-structure/props/vertical-align';
import heightConfig from '@/common/node-structure/props/custom-height';
import {
  applyColumnWidth,
  getPercentageColumn,
} from '@/page-components/column/utils';
import { GapValues } from '@/page-components/row';
import { HorizontalTextAlignValues } from '@/common/node-structure/props/horizontal-text-align';
import {
  defaultValue as gapDefaultValue,
  mobileDefaultValue as mobileGapDefaultValue,
} from '@/page-components/row/components/column-spacing';

let width = applyColumnWidth(
  {},
  {
    type: columnWidth.ColumnWidthTypes.EQUAL_WIDTH_COLUMNS,
    custom: {
      unit: '%',
    },
  },
  getPercentageColumn(100),
);

let mobileDefaults = {
  props: {},
};

const columnGapDefaults = {
  layout: {
    ...gapDefaultValue,
    verticalInnerGap: GapValues.INHERIT,
    horizontalInnerGap: GapValues.INHERIT,
  },
};

let defaults = {
  props: {
    verticalAlign: VerticalAlignValues.TOP,
    overlapOptions: false,
    ...columnGapDefaults,
  },
  localStyle: {
    ...width,
  },
  style: {
    textAlign: HorizontalTextAlignValues.CENTER,
    customHeight: heightConfig.defaultValue,
  },
  localProps: {
    internal: {
      heroSection: {
        type: null,
      },
    },
  },
};

const columnDefaultStructure = defaultNodeStructure(defaults, mobileDefaults);

export { columnDefaultStructure, defaults, columnGapDefaults };
