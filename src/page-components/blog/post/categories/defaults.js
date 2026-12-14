import { defaultNodeStructure } from '@/common/node-structure/index';

export const productCategoryDefaultLocalProps = { prefix: '' };
export const productCategoryDefaultStyle = {
  descendants: {
    categoriesLinks: {
      margin: {
        right: {
          value: '10',
          unit: 'px',
        },
      },
    },
    categoriesPrefix: {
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
  localProps: productCategoryDefaultLocalProps,
  style: productCategoryDefaultStyle,
});

export { defaultStructure as productExcerptDefaultStructure };
