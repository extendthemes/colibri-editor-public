import { defaultNodeStructure } from '@/common/node-structure/index';

export const navButtonDefaultStyle = {
  descendants: {
    navigationButton: {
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
export const navButtonDefaultLocalProps = {
  type: 'next',
  nextLabel: 'Next post:',
  prevLabel: 'Previous post:',
  stateType: '',
  postTitleLength: 30,
  showPostTitle: true,
};

const defaultStructure = defaultNodeStructure({
  style: navButtonDefaultStyle,
  localProps: navButtonDefaultLocalProps,
});

export { defaultStructure as navButtonDefaultStructure };
