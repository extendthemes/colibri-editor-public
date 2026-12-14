const SHOW_ON_VALUES = {
  MOBILE: 'offcanvas-mobile',
  MOBILE_TABLET: 'offcanvas-tablet',
  MOBILE_TABLET_DESKTOP: 'offcanvas-desktop',
  NONE: 'offcanvas-none',
};

const OFFSCREEN_WIDTH_UNITS = [
  { label: 'PX', value: 'px' },
  { label: '%', value: '%' },
];
const OFFSCREEN_WIDTH_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 800,
    step: 1,
  },
  '%': {
    min: 0,
    max: 100,
    step: 1,
  },
};

const OFFSCREEN_WIDTH_UNITS_DEFAULTS = {
  px: 170,
  '%': 15,
};

const HAMBURGER_BORDER_RADIUS_UNITS = [{ label: 'PX', value: 'px' }];
const HAMBURGER_BORDER_RADIUS_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 100,
    step: 1,
  },
};

const HAMBURGER_SIZE_UNITS = [{ label: 'PX', value: 'px' }];
const HAMBURGER_SIZE_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 100,
    step: 1,
  },
};

const HAMBURGER_PADDING_UNITS = [{ label: 'PX', value: 'px' }];
const HAMBURGER_PADDING_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 20,
    step: 1,
  },
};

const HAMBURGER_BORDER_WIDTH_UNITS = [{ label: 'PX', value: 'px' }];
const HAMBURGER_BORDER_WIDTH_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 10,
    step: 1,
  },
};

const PROPS_DATA = {};

const STYLE_DATA = {
  width: {
    UNITS: OFFSCREEN_WIDTH_UNITS,
    UNITS_SETTINGS: OFFSCREEN_WIDTH_UNITS_SETTINGS,
    UNITS_DEFAULTS: OFFSCREEN_WIDTH_UNITS_DEFAULTS,
  },
  descendants: {
    hamburgerButton: {
      borderRadius: {
        UNITS: HAMBURGER_BORDER_RADIUS_UNITS,
        UNITS_SETTINGS: HAMBURGER_BORDER_RADIUS_UNITS_SETTINGS,
      },
      borderWidth: {
        UNITS: HAMBURGER_BORDER_WIDTH_UNITS,
        UNITS_SETTINGS: HAMBURGER_BORDER_WIDTH_UNITS_SETTINGS,
      },
      size: {
        UNITS: HAMBURGER_SIZE_UNITS,
        UNITS_SETTINGS: HAMBURGER_SIZE_UNITS_SETTINGS,
      },
      padding: {
        UNITS: HAMBURGER_PADDING_UNITS,
        UNITS_SETTINGS: HAMBURGER_PADDING_UNITS_SETTINGS,
      },
    },
  },
};

const PROPERTIES = {
  STYLE: STYLE_DATA,
  PROPS: PROPS_DATA,
};

export { PROPERTIES };
export default PROPERTIES;
