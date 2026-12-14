import _ from '@/common/utils/lodash';
import { LoopSettings as settings } from '@/page-components/blog/loop/settings';
const BlogPostsSettings = _.merge({}, settings, {
  ui: {
    menuComponent: 'SettingsMenu',
  },
});

export { BlogPostsSettings };
