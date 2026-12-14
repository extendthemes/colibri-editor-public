import { sectionConfig } from '@/page-components/section/data/config';
import colibriStaticAssetURL from '@/common/utils/colibri-static-asset-url';

export default [
  {
    name: 'hop-section',
    element: {
      label: 'Block',
      group: 1,
      index: 1,
    },
    templates: [
      {
        category: 'blank',
        screenshot: colibriStaticAssetURL('blank.png'),
        name: 'blank',
        component: 'hop-section',
        isPublic: true,
        value: JSON.stringify(sectionConfig.defaultElement),
      },
    ],
  },
];
