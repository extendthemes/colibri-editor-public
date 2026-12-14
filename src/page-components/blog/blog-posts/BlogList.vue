<script>
import Component from '@/page-components/blog/loop/Loop';
import { BlogPostsSettings as settings } from './settings';
export default {
  name: 'BlogListComponent',
  extends: Component,
  computed: {
    query() {
      return {
        query: true,
        no_posts_found_text: this.getLocalProp('noPostsFoundText'),
        posts: this.getLocalProp('numberPosts'),
        filter_categories: this.arrayToString(
          this.getLocalProp('filter.categories'),
        ),
        filter_tags: this.arrayToString(this.getLocalProp('filter.tags')),
        filter_authors: this.arrayToString(this.getLocalProp('filter.authors')),
        order_by: this.getLocalProp('orderBy'),
        order_type: this.getLocalProp('orderType'),
      };
    },
  },
  settings,
};
</script>

<style scoped>
</style>
