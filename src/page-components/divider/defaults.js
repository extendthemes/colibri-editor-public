import { defaultNodeStructure } from '@/common/node-structure';

import horizontalAlignConfig from '@/common/node-structure/props/horizontal-align';

let horizontalAlignDefaultValue =
  horizontalAlignConfig.HorizontalAlignValues.CENTER;

export const dividerDefaultProps = {
  type: 'line',
};
export const dividerDefaultLocalProps = {
  iconName: 'font-awesome/star',
  iconType: 'svg',
};

export const dividerDefaultStyle = {
  padding: {
    bottom: {
      value: '10',
      unit: 'px',
    },
    top: {
      value: '10',
      unit: 'px',
    },
  },
  descendants: {
    icon: {
      fill: 'black',
      width: {
        value: 50,
        unit: 'px',
      },
      height: {
        value: 50,
        unit: 'px',
      },
      margin: {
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
    line: {
      width: {
        value: 25,
        unit: '%',
      },
      border: {
        top: {
          style: 'solid',
        },
        left: {
          style: 'solid',
        },
        right: {
          style: 'solid',
        },
        bottom: {
          width: {
            value: 3,
            unit: 'px',
          },
          color: 'black',
          style: 'solid',
        },
      },
    },
    enabledIcon: false,
  },
};

export const dividerDefaultStructure = defaultNodeStructure({
  style: dividerDefaultStyle,
  props: dividerDefaultProps,
  localProps: dividerDefaultLocalProps,
});
