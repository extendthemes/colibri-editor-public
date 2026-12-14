import { defaultItemSlots } from '@/page-components/blog/loop/data/defaults';

let name = 'hop-archive-loop';
export default [
  {
    name,
    element: {
      category: 'Blog Post',
      label: 'Blog Archive List',
      indexGroup: 10,
      index: 10,
      icon: 'colibri-blog-archive-list',
      value: {
        name,
        ...defaultItemSlots,
      },
    },
  },
];
