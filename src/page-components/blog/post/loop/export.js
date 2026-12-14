import { groupDefaultElement as buttonGroupDefaultElement } from '@/page-components/blog/post/read-more/defaults';

const defaultItemSlots = {
  slots: {
    item: [
      {
        name: 'hop-loop-item',
        children: [
          {
            name: 'hop-post-thumbnail',
          },
          {
            name: 'hop-post-meta',
          },
          {
            name: 'hop-post-title',
          },
          {
            name: 'hop-post-content',
          },
          buttonGroupDefaultElement,
        ],
      },
    ],
  },
};

export default [
  {
    name: 'hop-post-loop',
    element: {
      category: 'Blog Post',
      label: 'Post Loop',
      indexGroup: 10,
      index: 10,
      icon: 'colibri-post-content_1',
      value: {
        name: 'hop-post-loop',
        ...defaultItemSlots,
      },
    },
  },
];
