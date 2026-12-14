import { defaultNodeStructure } from '@/common/node-structure/index';

export const archiveNavButtonDefaultStyle = {
  descendants: {
    paginationNavigationButton: {
      typography: {
        color: '#03a9f4',
        decoration: 'underline',
      },
      border: {
        top: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'none',
          color: 'black',
          radius: {
            left: {
              value: '10',
              unit: 'px',
            },
            right: {
              value: '10',
              unit: 'px',
            },
          },
        },
        right: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'none',
          color: 'black',
        },
        bottom: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'none',
          color: 'black',
          radius: {
            left: {
              value: '10',
              unit: 'px',
            },
            right: {
              value: '10',
              unit: 'px',
            },
          },
        },
        left: {
          width: {
            value: '2',
            unit: 'px',
          },
          style: 'none',
          color: 'black',
        },
      },
    },
  },
};
export const archiveNavButtonDefaultLocalProps = {
  type: 'next',
  nextLabel: 'Next',
  prevLabel: 'Back',
  stateType: '',
};

const defaultStructure = defaultNodeStructure({
  style: archiveNavButtonDefaultStyle,
  localProps: archiveNavButtonDefaultLocalProps,
});

export { defaultStructure as archiveNavButtonDefaultStructure };
