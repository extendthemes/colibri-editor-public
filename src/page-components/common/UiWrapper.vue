<script>
import _ from '@/common/utils/lodash';

export default {
  name: 'UiWrapper',
  functional: true,

  render(createElement, { data, parent, children }) {
    let isPreview = parent.isPreview;
    if (isPreview) {
      return children;
    } else {
      return createElement('div', data, children);
    }
  },
};
</script>

<style scoped>
</style>
