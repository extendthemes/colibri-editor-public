import { defaultNodeStructure } from '@/common/node-structure/index';
import icon from '@/page-components/icon/index';

const iconDefaultStyle = {
  descendants: {
    icon: {
      fill: '#000000',
      width: {
        value: 100,
        unit: 'px',
      },
      height: {
        value: 100,
        unit: 'px',
      },
    },
  },
};

export const iconDefaultStructure = defaultNodeStructure({
  style: iconDefaultStyle,
  props: icon.defaultValue,
  localProps: icon.defaultLocalProps,
});
