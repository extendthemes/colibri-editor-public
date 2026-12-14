import { defaultNodeStructure, Units } from '@/common/node-structure';
import buttonConfig from '@/page-components/button/config';
import horizontalTextAlign from '@/common/node-structure/props/horizontal-text-align';
import defaultSizeStyle from '@/page-components/button/data/button-sizes/medium';
let textAlignDefault = horizontalTextAlign.HorizontalTextAlignValues.CENTER;

let radius = {
  value: 5,
  unit: Units.PX,
};

let backgroundBorderColor = '${theme.colors.0}';
let hoverBackgroundBorderColor = '${theme.colors.0|variant3}';

let border = {
  color: backgroundBorderColor,
  style: 'solid',
  width: {
    value: '2',
    unit: 'px',
  },
};

let borderHover = {
  color: hoverBackgroundBorderColor,
};
let borderWithRadius = {
  ...border,
  radius: {
    right: radius,
    left: radius,
  },
};

let defaultTypography = defaultSizeStyle.typography;
export const buttonDefaultStyle = {
  textAlign: textAlignDefault,
  background: {
    color: backgroundBorderColor,
  },
  typography: {
    color: '#fff',
    family: 'Open Sans',
    margin: {
      top: '',
      bottom: '2rem',
    },
    ...defaultTypography,
  },

  border: {
    top: {
      ...borderWithRadius,
    },
    bottom: {
      ...borderWithRadius,
    },
    right: {
      ...border,
    },
    left: {
      ...border,
    },
  },

  padding: {
    ...defaultSizeStyle.padding,
  },

  states: {
    hover: {
      background: {
        color: hoverBackgroundBorderColor,
      },
      border: {
        top: {
          ...borderHover,
        },
        right: {
          ...borderHover,
        },
        bottom: {
          ...borderHover,
        },
        left: {
          ...borderHover,
        },
      },
    },
  },
  descendants: {
    icon: {
      size: {
        ...defaultSizeStyle.descendants.icon.size,
      },
      margin: {
        left: {
          value: '0',
          unit: 'px',
        },
        right: {
          value: '10',
          unit: 'px',
        },
      },
    },
  },
};

export const buttonDefaultStructure = defaultNodeStructure({
  oldStyle: buttonDefaultStyle,
  props: buttonConfig.defaultValue,
  localProps: buttonConfig.defaultLocalProps,
});
