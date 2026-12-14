let name = 'hop-post-nav-container';
import { defaultElement } from '@/page-components/row/data/defaults';
export default [
  {
    name,
    element: {
      category: 'Blog Components',
      label: 'Blog Navigation',
      indexGroup: 10,
      index: 10,
      icon: 'colibri-post-content_1',
      value: {
        ...defaultElement,
        name,
      },
    },
  },
];
