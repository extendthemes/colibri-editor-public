import { defaultNodeStructure } from '@/common/node-structure/index';

export const productTitleDefaultStyle = {
  descendants: {
    title: {
      margin: {
        bottom: {
          value: 0,
          unit: 'px',
        },
      },
    },
  },
};
export const productTitleDefaultLocalProps = {
  headingType: 'h3',
};

const defaultStructure = defaultNodeStructure({
  style: productTitleDefaultStyle,
  localProps: productTitleDefaultLocalProps,
});

export { defaultStructure as productTitleDefaultStructure };
