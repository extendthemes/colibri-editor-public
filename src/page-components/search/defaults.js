import { defaultNodeStructure } from '@/common/node-structure';

let searchDefaultStyle = {
  descendants: {
    input: {
      border: {
        top: {
          color: 'black',
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
        },
        left: {
          color: 'black',
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
        },
        right: {
          color: 'black',
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
        },
        bottom: {
          color: 'black',
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
        },
      },
    },
    button: {
      width: {
        value: '50',
        unit: 'px',
      },
      color: '#ffffff',
      backgroundColor: '#000000',
    },
    icon: {
      width: {
        value: '25',
        unit: 'px',
      },
      fill: '#ffffff',
    },
    lightboxInput: {
      height: {
        value: 50,
        unit: 'px',
      },
    },
  },
};

let searchDefaultProps = {
  layout: 'inputAndButton',
  buttonType: 'icon',
  stateButtonStyle: 'normal',
  stateInputStyle: 'normal',
};

let searchDefaultLocalProps = {
  placeholderText: 'Search...',
  iconName: 'font-awesome/search',
  iconType: 'svg',
  buttonText: 'Search',
};

const defaultStructure = defaultNodeStructure({
  style: searchDefaultStyle,
  props: searchDefaultProps,
  localProps: searchDefaultLocalProps,
});

export { defaultStructure as searchDefaultStructure };
