import { defaultNodeStructure } from '@/common/node-structure/index';
import { PROPERTIES } from '../index';

const PROPS_DATA = PROPERTIES.PROPS;

const props = {
  showPanelInCustomizer: false,
};

const HAMBURGER_PADDING = {
  top: {
    unit: 'px',
    value: '5',
  },
  bottom: {
    unit: 'px',
    value: '5',
  },
  left: {
    unit: 'px',
    value: '5',
  },
  right: {
    unit: 'px',
    value: '5',
  },
};
const HAMBURGER_BORDER_COMMON_PROPERTIES = {
  width: {
    value: '0',
    unit: 'px',
  },
  style: 'solid',
  color: 'black',
};
const HAMBURGER_BORDER_RADIUS = {
  left: {
    unit: '%',
    value: '100',
  },
  right: {
    unit: '%',
    value: '100',
  },
};

const HAMBURGER_BORDER = {
  top: {
    radius: HAMBURGER_BORDER_RADIUS,
    ...HAMBURGER_BORDER_COMMON_PROPERTIES,
  },
  left: {
    ...HAMBURGER_BORDER_COMMON_PROPERTIES,
  },
  right: {
    ...HAMBURGER_BORDER_COMMON_PROPERTIES,
  },
  bottom: {
    radius: HAMBURGER_BORDER_RADIUS,
    ...HAMBURGER_BORDER_COMMON_PROPERTIES,
  },
};
const style = {
  descendants: {
    offscreen: {
      background: {
        color: '#222B34',
      },
      width: {
        value: 300,
        unit: 'px',
        important: true,
      },
    },
    offscreenOverlay: {
      background: {
        color: 'rgba(0,0,0,0.5)',
      },
    },
    hamburgerButton: {
      background: {
        color: 'rgba(0, 0, 0, 0.1)',
      },
      border: HAMBURGER_BORDER,
      fill: 'white',
      padding: HAMBURGER_PADDING,
      size: {
        unit: 'px',
        value: '24',
      },
    },
  },
};
export const nodeStructure = defaultNodeStructure({
  props,
  style,
});
