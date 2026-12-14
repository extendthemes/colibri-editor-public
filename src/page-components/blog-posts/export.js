import colibriDebug from '@/common/utils/colibri-debug';

let component = {
  name: 'hop-blog-posts',
  title: 'Blog Posts [Deprecated]',
};

if (colibriDebug()) {
  component.element = {
    category: 'Components',
    label: 'Blog Posts [Deprecated]',
    indexGroup: 3,
    index: 28,
    icon: 'colibri-blog-posts',
  };
}

export default [component];
