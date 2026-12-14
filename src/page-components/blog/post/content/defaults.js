import { defaultNodeStructure } from '@/common/node-structure/index';

export const productContentDefaultLocalProps = {};
export const productContentDefaultStyle = {
  descendants: {
    content: {
      margin: {
        bottom: {
          value: 0,
          unit: 'px',
        },
      },
    },
  },
};

const defaultStructure = defaultNodeStructure({
  localProps: productContentDefaultLocalProps,
  style: productContentDefaultStyle,
});

export { defaultStructure as productExcerptDefaultStructure };
