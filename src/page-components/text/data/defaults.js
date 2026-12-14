import { defaultValue, defaultLocalProps } from '@/page-components/text/config';
import { defaultNodeStructure } from '@/common/node-structure/index';
import { PROPERTIES } from '@/page-components/text/config';
let style = {
  descendants: {
    list: {
      padding: {
        left: {
          unit: 'px',
          value: '',
        },
      },
    },
    orderedList: {
      listStyleType: PROPERTIES.ORDERED_LIST_TYPE.DEFAULT,
    },
    unOrderedList: {
      listStyleType: PROPERTIES.UNORDERED_LIST_TYPE.DEFAULT,
    },
  },
};

const defaultStructure = defaultNodeStructure({
  style,
  props: defaultValue,
  localProps: defaultLocalProps,
});

export { defaultStructure as textDefaultStructure };
