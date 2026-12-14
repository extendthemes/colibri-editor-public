import { defaultNodeStructure } from '@/common/node-structure';

export const rssWidgetDefaultStyle = {
  descendants: {
    'widget-title': {
      typography: {
        color: 'rgb(3, 169, 244)',
        decoration: 'underline',
      },
    },
  },
};

const defaultStructure = defaultNodeStructure({
  style: rssWidgetDefaultStyle,
});

export { defaultStructure as rssWidgetDefaultStructure };
