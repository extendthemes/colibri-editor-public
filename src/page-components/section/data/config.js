import { ELEMENTS } from '@/page-components/components-list';
import { defaultNodeStructure } from '@/common/node-structure/index';
import {
  applyColumnWidth,
  getPercentageColumn,
} from '@/page-components/column/utils';

let WidthTypesEnum = {
  BOXED: 'boxed',
  FULL_WIDTH: 'full-width',
};
let widthItems = [
  { value: WidthTypesEnum.BOXED, label: 'Container' },
  { value: WidthTypesEnum.FULL_WIDTH, label: 'Full' },
];

let defaultValue = {
  width: WidthTypesEnum.BOXED,
  verticalAlign: 'center',
  showHeader: false,
  overlapSection: false,
  attrs: {
    name: 'blank',
    id: 'blank',
  },
};

let columnDefaultData = defaultNodeStructure({
  localStyle: {
    ...applyColumnWidth({}, getPercentageColumn(50)),
  },
});
let rowDefaultdata = defaultNodeStructure({
  props: {
    layout: {
      equalWidth: false,
    },
  },
});
let headerColumnDefaultData = defaultNodeStructure({
  localStyle: {
    ...applyColumnWidth({}, getPercentageColumn(80)),
  },
});
let headerHeadingDefaultData = defaultNodeStructure({
  props: {
    headerType: '2',
  },
});
let defaultElement = {
  node: {
    name: ELEMENTS.SECTION,
    slots: {
      header: [
        {
          name: ELEMENTS.ROW,
          ...rowDefaultdata,
          children: [
            {
              name: ELEMENTS.COLUMN,
              ...headerColumnDefaultData,
              children: [
                {
                  name: ELEMENTS.HEADING,
                  ...headerHeadingDefaultData,
                },
                {
                  name: ELEMENTS.TEXT,
                },
              ],
            },
          ],
        },
      ],
    },
    children: [
      {
        name: ELEMENTS.ROW,
        ...rowDefaultdata,
        children: [
          {
            name: ELEMENTS.COLUMN,
            ...columnDefaultData,
          },
          {
            name: ELEMENTS.COLUMN,
            ...columnDefaultData,
          },
        ],
      },
    ],
  },
  rules: [],
};

const sectionConfig = {
  WidthTypesEnum,
  widthItems,
  defaultValue,
  defaultElement,
};

export { sectionConfig };
