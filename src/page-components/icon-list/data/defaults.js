import { defaultNodeStructure } from '@/common/node-structure/index';
import iconList, {
  getDefaultIconList,
} from '@/page-components/icon-list/props/icon-list';

export const iconListDefaultStyle = {
  descendants: {
    icon: {
      fill: '#000000',
      width: {
        value: 18,
        unit: 'px',
      },
      height: {
        value: 18,
        unit: 'px',
      },
      padding: {
        left: {
          value: 20,
          unit: 'px',
        },
      },
    },
    'list-item': {
      horizontalAlign: 'center',
      padding: {
        bottom: {
          value: 0,
          unit: 'px',
        },
      },
    },
    containerDivider: {
      width: {
        value: 100,
        unit: '%',
      },
      padding: {
        bottom: {
          value: 10,
          unit: 'px',
        },
        top: {
          value: 10,
          unit: 'px',
        },
        left: {
          value: 0,
          unit: 'px',
        },
        right: {
          value: 0,
          unit: 'px',
        },
      },
    },
    divider: {
      color: 'rgb(0,0,0)',
      width: {
        value: 100,
        unit: '%',
      },
      height: {
        value: 0,
        unit: '%',
      },
      border: {
        bottom: {
          style: 'solid',
          color: 'rgb(0,0,0)',
          width: {
            value: 1,
            unit: 'px',
          },
        },
        top: {
          style: 'solid',
          width: {
            value: 0,
            unit: 'px',
          },
        },
        left: {
          style: 'solid',
          width: {
            value: 0,
            unit: 'px',
          },
        },
        right: {
          style: 'solid',
          width: {
            value: 0,
            unit: 'px',
          },
        },
      },
      margin: {
        left: {
          value: 0,
          unit: 'px',
        },
      },
    },

  },
};
const defaultElement = {
  name: 'hop-icon-list',
  ...defaultNodeStructure({ localProps: { iconList: getDefaultIconList() } }),
};

export { defaultElement };

export const iconListDefaultStructure = defaultNodeStructure({
  style: iconListDefaultStyle,
  props: iconList.defaultValue,
  localProps: iconList.defaultLocalProps,
});
