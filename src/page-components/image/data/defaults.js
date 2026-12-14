import { defaultNodeStructure } from '@/common/node-structure/index';
import image from '@/page-components/image/index';

const defaultStructure = defaultNodeStructure({
  style: {
    descendants: {
      image: {
        opacity: {
          value: '1',
          unit: '%',
        },
      },
      caption: {
        margin: {
          top: {
            value: '10',
            unit: 'px',
          },
        },
      },
      frameImage: {
        zIndex: -1,
        transform: {
          translate: {
            x: {
              value: '10',
              unit: '%',
            },
            y: {
              value: '10',
              unit: '%',
            },
          },
        },
        backgroundColor: 'rgb(0,0,0)',
        height: {
          value: 100,
          unit: '%',
        },
        width: {
          value: 100,
          unit: '%',
        },
        border: {
          top: {
            color: 'rgb(0,0,0)',
            width: {
              value: 10,
              unit: 'px',
            },
          },
          left: {
            color: 'rgb(0,0,0)',
            width: {
              value: 10,
              unit: 'px',
            },
          },
          right: {
            color: 'rgb(0,0,0)',
            width: {
              value: 10,
              unit: 'px',
            },
          },
          bottom: {
            color: 'rgb(0,0,0)',
            width: {
              value: 10,
              unit: 'px',
            },
          },
        },
      },
    },
  },
  localStyle: {
    descendants: {
      image: {
        maxWidth: {
          unit: 'px',
          value: '',
        },
        maxHeight: {
          unit: 'px',
          value: '',
        },
      },
    },
  },
  props: image.defaultValue,
  localProps: image.defaultLocalProps,
});

export { defaultStructure as imageDefaultStructure };
