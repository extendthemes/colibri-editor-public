<script>
import content from '@/page-components/blog/loop/ui/Content';

let ShowQueryMixin = {
  computed: {
    showQuery() {
      return true;
    },
  },
};

export default {
  name: 'BlogPostsContent',
  extends: content,
  mixins: [ShowQueryMixin],
  computed: {
    showNumberPosts() {
      return true;
    },
  },
};
</script>

<style scoped>
</style>
