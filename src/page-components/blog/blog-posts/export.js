import blogConfig from './config';

let name = 'hop-blog-list';
export default [
  {
    name,
    title: 'Blog Posts',
    element: {
      category: 'Components',
      label: 'Blog Posts',
      indexGroup: 3,
      index: 28,
      icon: 'colibri-blog-posts',
      value: blogConfig.defaultContent,
    },
  },
];
