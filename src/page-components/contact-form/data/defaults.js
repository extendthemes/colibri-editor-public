import { defaultNodeStructure } from '@/common/node-structure/index';

export const localProps = {
  shortcode: '',
  useShortcodeStyle: false,
};

export const style = {
  descendants: {
    inputs: {
      margin: {
        top: {
          value: '4',
          unit: 'px',
        },
        bottom: {
          value: '16',
          unit: 'px',
        },
      },
      background: {
        color: '#ffffff',
      },
      border: {
        top: {
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
        bottom: {
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
        left: {
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
        right: {
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
      },
    },
    'info-notice': {
      border: {
        top: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
        bottom: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
        left: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
        right: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
      },
    },
    'error-notice': {
      border: {
        top: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
        bottom: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
        left: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
        right: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
      },
    },
    'success-notice': {
      border: {
        top: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
        bottom: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
        left: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
        right: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'solid',
          color: 'black',
        },
      },
    },
  },
};

const props = {
  compliedStyleFlags: {
    forminator: {
      validationError: false,
    },
  },
};

const defaultStructure = defaultNodeStructure({
  localProps,
  style,
  props,
});

export { defaultStructure as contactFormDefaultStructure };
