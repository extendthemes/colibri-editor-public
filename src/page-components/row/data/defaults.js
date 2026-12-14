import { defaultNodeStructure } from '@/common/node-structure/index';
import row from '@/page-components/row/index';
import {
  applyColumnWidth,
  getPercentageColumn,
} from '@/page-components/column/utils';

const defaultStructure = defaultNodeStructure({
  style: {},
  props: {
    ...row.defaultValue,
    media: {
      mobile: row.mobileDefaultValue,
    },
  },
});

let columnDefaultData = defaultNodeStructure({
  localStyle: {
    ...applyColumnWidth({}, getPercentageColumn(50)),
  },
});
let rowDefaultData = defaultNodeStructure({
  props: {
    layout: {
      equalWidth: false,
    },
  },
});

let defaultElement = {
  name: 'hop-row',
  ...rowDefaultData,
  children: [
    {
      name: 'hop-column',
      ...columnDefaultData,
    },
    {
      name: 'hop-column',
      ...columnDefaultData,
    },
  ],
};

export { defaultStructure as rowDefaultStructure, defaultElement };
