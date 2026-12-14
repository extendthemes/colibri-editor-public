import { defaultNodeStructure } from '@/common/node-structure/index';
import heading from '@/page-components/heading/index';

const defaultStructure = defaultNodeStructure({
  style: {
    descendants: {
      svgShape: {
        stroke: { width: { value: '8', unit: 'px' }, color: '#000000' },
      },
    },
  },
  props: heading.defaultValue,
  localProps: heading.defaultLocalProps,
});

export { defaultStructure as headingDefaultStructure };
