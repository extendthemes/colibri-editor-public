import { defaultNodeStructure } from '@/common/node-structure/index';

export const productExcerptDefaultLocalProps = {
  separator: '|',
  showIcons: true,
  metadata: [],
  dateFormat: 'F j, Y',
};

const productExcerptDefaultStyle = {
  descendants: {
    icons: {
      width: {
        value: 20,
        unit: 'px',
      },
      height: {
        value: 20,
        unit: 'px',
      },
    },
  },
};

const defaultStructure = defaultNodeStructure({
  localProps: productExcerptDefaultLocalProps,
  style: productExcerptDefaultStyle,
});

export { defaultStructure as productExcerptDefaultStructure };
