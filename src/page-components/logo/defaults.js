import { defaultNodeStructure } from '@/common/node-structure';
import _ from '@/common/utils/lodash';
import linkConfig from '@/common/node-structure/props/link-control';
import logoConfig from './config';
import horizontalTextAlignConfig from '@/common/node-structure/props/horizontal-text-align';

let linkCustomValue = {};
let linkDefaultValue = _.merge({}, linkConfig.defaultValue, linkCustomValue);

export const logoDefaultStyle = {
  ancestor: {
    sticky: {
      descendants: {
        image: {
          maxHeight: {
            value: '70',
            unit: 'px',
          },
        },
        text: {
          color: '#000000',
          typography: {
            decoration: 'none',
          },
        },
      },
    },
  },

  descendants: {
    image: {
      maxHeight: {
        value: '70',
        unit: 'px',
      },
    },
    text: {
      color: '#ffffff',
      typography: {
        decoration: 'none',
      },
    },
  },
};

let localProps = {};

export const logoDefaultProps = {
  layoutType: logoConfig.layoutTypes.IMAGE,
  alternateLogoImage: '',
  linkTo: 'homePage',
  link: linkDefaultValue,
  spaceText: { value: '10', unit: 'px' },
  horizontalTextAlign:
    horizontalTextAlignConfig.HorizontalTextAlignValues.CENTER,
};

const defaultStructure = defaultNodeStructure({
  localProps,
  style: logoDefaultStyle,
  props: logoDefaultProps,
});

export { defaultStructure as logoDefaultStructure };
