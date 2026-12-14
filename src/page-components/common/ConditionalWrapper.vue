<script>
export default {
  name: 'ConditionalWrapper',
  functional: true,

  props: {
    show: {
      type: Boolean,
      default: false,
    },
  },

  render(createElement, { data, parent, children, props }) {
    if (props.show) {
      return createElement('div', data, children);
    } else {
      return children;
    }
  },
};
</script>

<style scoped>
</style>
