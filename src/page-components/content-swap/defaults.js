import { defaultNodeStructure } from '@/common/node-structure';
import { HorizontalTextAlignValues } from '@/common/node-structure/props/horizontal-text-align';

const contentSwapContent = {
  show: false,
  hover: {
    effectType: 'fadeIn',
    effect: {
      type: 'fadeIn',
      direction: '',
    },
  },
};

const contentSwapStyle = {
  textAlign: HorizontalTextAlignValues.CENTER,
  descendants: {
    normal: {
      animation: {
        duration: { value: '1000', unit: 'ms' },
      },
      width: {
        value: 100,
        unit: '%',
      },
      background: {
        color: 'rgb(233,100,100)',
      },
    },
    hover: {
      animation: {
        duration: { value: '1000', unit: 'ms' },
      },
      background: {
        color: 'rgb(233,215,215)',
      },
    },
  },
};

export const contentSwapStructure = defaultNodeStructure({
  style: contentSwapStyle,
  props: contentSwapContent,
});
