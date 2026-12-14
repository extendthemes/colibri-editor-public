import { defaultNodeStructure } from '@/common/node-structure/index';
import link from '@/page-components/link/index';

const linkDefaultStyle = {
  descendants: {
    icon: {
      width: {
        value: 18,
        unit: 'px',
      },
      height: {
        value: 18,
        unit: 'px',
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

export const linkDefaultStructure = defaultNodeStructure({
  style: linkDefaultStyle,
  props: link.defaultValue,
  localProps: link.defaultLocalProps,
});
