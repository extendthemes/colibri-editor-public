<script>
import _ from '@/common/utils/lodash';

export default {
  name: 'OuterHtml',
  functional: true,
  props: {
    html: '',
  },
  render(createElement, { data, parent, children, props }) {
    return [props.html];
  },
};
</script>

<style scoped>
</style>
