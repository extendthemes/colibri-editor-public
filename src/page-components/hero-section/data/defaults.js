import { defaultStructure as sectionDefaultStructure } from '@/page-components/section/data/defaults';
import { defaultNodeStructure } from '@/common/node-structure/index';

const heroDefaultStructure = defaultNodeStructure({
  style: {
    separatorTop: {
      color: 'white',
    },
    separatorBottom: {
      color: 'white',
    },
  },
  props: {
    downArrow: {
      enabled: false,
    },
  },
});

const defaultStructure = _.merge(
  {},
  sectionDefaultStructure,
  heroDefaultStructure,
);

export { defaultStructure };
