import { defaultNodeStructure } from '@/common/node-structure/index';
import { VerticalAlignValues } from '@/common/node-structure/props/vertical-align';
import { HorizontalTextAlignValues } from '@/common/node-structure/props/horizontal-text-align';

export const productExcerptDefaultLocalProps = {
  showPlaceholder: true,
  addLink: true,
};

const productThumbnailDefaultStyle = {
  background: {
    color: '#F79007',
  },
  textAlign: HorizontalTextAlignValues.CENTER,
  descendants: {
    image: {
      height: {
        value: 300,
        unit: 'px',
      },
      object: {
        position: 'center center',
        fit: 'cover',
      },
    },
  },
};

const props = {
  verticalAlign: VerticalAlignValues.MIDDLE,
  attrs: {
    overflowOption: 'hidden',
  },
};

const defaultStructure = defaultNodeStructure({
  localProps: productExcerptDefaultLocalProps,
  style: productThumbnailDefaultStyle,
  props,
});

export {
  productThumbnailDefaultStyle,
  defaultStructure as productExcerptDefaultStructure,
};
