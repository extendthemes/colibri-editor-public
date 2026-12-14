import { defaultNodeStructure } from '@/common/node-structure';

export const searchWidgetDefaultLocalProps = {
  stateInput: '',
  stateButton: '',
};
export const searchWidgetDefaultStyle = {
  descendants: {
    'widget-input': {
      padding: {
        top: { value: '8', unit: 'px' },
        right: { value: '12', unit: 'px' },
        bottom: { value: '8', unit: 'px' },
        left: { value: '12', unit: 'px' },
      },
      typography: {
        size: { unit: 'px', value: '16' },
      },
      background: { color: 'rgb(255, 252, 252)' },
      border: {
        top: {
          color: 'rgb(222, 222, 222)',
          width: { value: '1', unit: 'px' },
          style: 'solid',
        },
        left: {
          color: 'rgb(222, 222, 222)',
          width: { value: '1', unit: 'px' },
          style: 'solid',
        },
        right: {
          color: 'rgb(222, 222, 222)',
          width: { value: '1', unit: 'px' },
          style: 'solid',
        },
        bottom: {
          color: 'rgb(222, 222, 222)',
          width: { value: '1', unit: 'px' },
          style: 'solid',
        },
      },
      margin: {
        top: { value: '0', unit: 'px' },
        right: { value: '0', unit: 'px' },
        bottom: { value: '0', unit: 'px' },
        left: { value: '0', unit: 'px' },
      },
    },
    'widget-button': {
      background: { color: '${theme.colors.0}' },
      typography: {
        color: '${theme.colors.4}',
        size: { unit: 'px', value: '16' },
        lineHeight: { unit: '', value: '1' },
      },
      border: {
        top: {
          style: 'none',
          radius: {
            left: { value: 0, unit: 'px' },
            right: { value: '8', unit: 'px' },
          },
        },
        right: { style: 'none' },
        bottom: {
          style: 'none',
          radius: {
            left: { value: '0', unit: 'px' },
            right: { value: '8', unit: 'px' },
          },
        },
        left: { style: 'none' },
      },
      width: 'auto',
      padding: {
        top: { value: '10', unit: 'px' },
        right: { value: '12', unit: 'px' },
        bottom: { value: '10', unit: 'px' },
        left: { value: '12', unit: 'px' },
      },
      margin: {
        top: { value: '0', unit: 'px' },
        right: { value: '0', unit: 'px' },
        bottom: { value: '0', unit: 'px' },
        left: { value: '0', unit: 'px' },
      },
    },
    'widget-box': { background: {} },
    'widget-button-text': { display: 'none' },
    'widget-button-icon': { display: 'inline-block' },
  },
};

const defaultStructure = defaultNodeStructure({
  localProps: searchWidgetDefaultLocalProps,
  style: searchWidgetDefaultStyle,
});

export { defaultStructure as searchWidgetDefaultStructure };
