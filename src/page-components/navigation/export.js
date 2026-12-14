import { CComponentNavigation } from '@/page-components/navigation/config';
export default [
  {
    name: 'hop-navigation',
    element: {
      label: 'Navigation',
      group: 1,
      index: 100,
    },
    templates: [
      {
        category: 'navigation',
        name: 'navigation',
        component: 'hop-navigation',
        isPublic: true,
        value: JSON.stringify(CComponentNavigation.default.element),
      },
    ],
    config: CComponentNavigation,
  },
];
