import { defaultNodeStructure } from '@/common/node-structure/index';
import socialIcons from '@/page-components/social-icons/index';

const defaultStructure = defaultNodeStructure({
  style: {
    descendants: {
      'icon-content': {
        fill: 'rgb(0, 0, 0)',
        width: {
          value: '20',
          unit: 'px',
        },
        height: {
          value: '20',
          unit: 'px',
        },
      },
      icon: {
        margin: {
          right: {
            value: '10',
            unit: 'px',
          },
        },
        padding: {
          top: {
            value: '10',
            unit: 'px',
          },
          right: {
            value: '10',
            unit: 'px',
          },
          bottom: {
            value: '10',
            unit: 'px',
          },
          left: {
            value: '10',
            unit: 'px',
          },
        },
      },
    },
  },
  props: socialIcons.defaultValue,
  localProps: socialIcons.defaultLocalProps,
});

export { defaultStructure as socialIconsListDefaultStructure };
