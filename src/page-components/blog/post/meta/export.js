import { defaultNodeStructure } from '@/common/node-structure';
let name = 'hop-post-meta';
export default [
  {
    name,
    element: {
      category: 'Blog Components',
      label: 'Post Metadata',
      indexGroup: 3,
      index: 99,
      icon: 'colibri-post-meta',
      value: {
        name,
        ...defaultNodeStructure({
          localProps: {
            metadata: [
              {
                value: 'author',
                name: 'Author',
                check: true,
                icon: 'font-awesome/user',
                id: 1,
                prefix: '',
                suffix: '',
              },
              {
                value: 'date',
                name: 'Date',
                check: true,
                icon: 'font-awesome/calendar',
                id: 2,
                prefix: '',
                suffix: '',
              },
              {
                value: 'time',
                name: 'Time',
                check: true,
                icon: 'font-awesome/clock-o',
                id: 3,
                prefix: '',
                suffix: '',
              },
              {
                value: 'comments',
                name: 'Comments',
                check: true,
                icon: 'font-awesome/comment',
                id: 4,
                prefix: '',
                suffix: '',
              },
            ],
          },
        }),
      },
    },
  },
];
