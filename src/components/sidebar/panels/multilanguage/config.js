const TYPE_VALUES = {
  DROPDOWN: 'dropdown',
  FLAGS: 'flags',
};

const TYPE_ITEMS = [
  { label: 'dropdown', value: TYPE_VALUES.DROPDOWN },
  { label: 'flags', value: TYPE_VALUES.FLAGS },
];

const TYPE = {
  values: TYPE_VALUES,
  items: TYPE_ITEMS,
};

const FLAGS_PADDING_UNITS = [{ label: 'PX', value: 'px' }];
const FLAGS_PADDING_UNITS_OPTIONS = {
  px: {
    min: 0,
    max: 20,
    step: 1,
  },
};
const FLAGS_PADDING = {
  units: FLAGS_PADDING_UNITS,
  unitsOptions: FLAGS_PADDING_UNITS_OPTIONS,
};
const CONTAINER_OFFSET_TOP_UNITS = [{ label: 'PX', value: 'px' }];
const CONTAINER_OFFSET_TOP_UNITS_OPTIONS = {
  px: {
    min: 0,
    max: 150,
    step: 1,
  },
};
const CONTAINER_OFFSET_TOP = {
  units: CONTAINER_OFFSET_TOP_UNITS,
  unitsOptions: CONTAINER_OFFSET_TOP_UNITS_OPTIONS,
};

const style = {
  descendants: {
    container: {
      background: {
        color: 'white',
      },
      top: {
        unit: 'px',
        value: 80,
      },
      border: {
        top: {
          radius: {
            left: {
              unit: 'px',
              value: 4,
            },
            right: {
              unit: 'px',
              value: 0,
            },
          },
        },
        bottom: {
          radius: {
            left: {
              unit: 'px',
              value: 4,
            },
            right: {
              unit: 'px',
              value: 0,
            },
          },
        },
      },
    },
    flags: {
      padding: {
        top: {
          unit: 'px',
          value: 14,
        },
        right: {
          unit: 'px',
          value: 18,
        },
        bottom: {
          unit: 'px',
          value: 14,
        },
        left: {
          unit: 'px',
          value: 18,
        },
      },
    },
  },
};
const props = {
  enabled: true,
  type: TYPE.values.DROPDOWN,
};
const DEFAULT_VALUE = {
  props,
  style,
};
export default {
  TYPE,
  FLAGS_PADDING,
  CONTAINER_OFFSET_TOP,
  DEFAULT_VALUE,
};
