import { defaultNodeStructure } from '@/common/node-structure/index';

export const productTagsDefaultLocalProps = { prefix: '' };
export const productTagsDefaultStyle = {
  descendants: {
    tagsLinks: {
      margin: {
        right: {
          value: '10',
          unit: 'px',
        },
      },
    },
    tagsPrefix: {
      margin: {
        right: {
          value: '16',
          unit: 'px',
        },
      },
    },
  },
};
const defaultStructure = defaultNodeStructure({
  localProps: productTagsDefaultLocalProps,
  style: productTagsDefaultStyle,
});

export { defaultStructure as productTagsDefaultStructure };
