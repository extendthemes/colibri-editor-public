import { defaultNodeStructure } from '@/common/node-structure';

export const widgetAreaDefaultStyle = {
  descendants: {
    widgetListItemLink: {
      typography: { color: '#1989fa' },
    },
    widgetListItem: {
      typography: { color: 'black' },
    },
    widgetBox: {
      textAlign: 'left',
    },
    widgetInput: {
      bullet: {
        listStyleType: false,
      },
      typography: { color: 'black' },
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
  },
};
export const widgetAreaDefaultLocalProps = {
  showBullets: false,
};

const defaultStructure = defaultNodeStructure({
  style: widgetAreaDefaultStyle,
  localProps: widgetAreaDefaultLocalProps,
});

export { defaultStructure as widgetAreaDefaultStructure };
